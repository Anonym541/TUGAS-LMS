package com.lms_poltekcwe.lms_backend.controller;

import java.time.LocalDateTime;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.lms_poltekcwe.lms_backend.entity.Assignment;
import com.lms_poltekcwe.lms_backend.entity.ClassEnrollment;
import com.lms_poltekcwe.lms_backend.entity.ClassItem;
import com.lms_poltekcwe.lms_backend.entity.CustomClass;
import com.lms_poltekcwe.lms_backend.entity.Discussion;
import com.lms_poltekcwe.lms_backend.entity.LmsClass;
import com.lms_poltekcwe.lms_backend.entity.Quiz;
import com.lms_poltekcwe.lms_backend.entity.Submission;
import com.lms_poltekcwe.lms_backend.entity.User;
import com.lms_poltekcwe.lms_backend.entity.WeeklyModule;
import com.lms_poltekcwe.lms_backend.repository.AssignmentRepository;
import com.lms_poltekcwe.lms_backend.repository.ClassEnrollmentRepository;
import com.lms_poltekcwe.lms_backend.repository.ClassItemRepository;
import com.lms_poltekcwe.lms_backend.repository.CustomClassRepository;
import com.lms_poltekcwe.lms_backend.repository.DiscussionRepository;
import com.lms_poltekcwe.lms_backend.repository.LmsClassRepository;
import com.lms_poltekcwe.lms_backend.repository.QuizRepository;
import com.lms_poltekcwe.lms_backend.repository.SubmissionRepository;
import com.lms_poltekcwe.lms_backend.repository.UserRepository;
import com.lms_poltekcwe.lms_backend.repository.WeeklyModuleRepository;

@RestController
@RequestMapping("/api/lms")
@CrossOrigin(origins = "*")
public class LmsContentController {

    @Autowired
    private LmsClassRepository classRepo;

    @Autowired
    private ClassEnrollmentRepository enrollmentRepo;

    @Autowired
    private WeeklyModuleRepository moduleRepo;

    @Autowired
    private AssignmentRepository assignmentRepo;

    @Autowired
    private QuizRepository quizRepo;

    @Autowired
    private DiscussionRepository discussionRepo;

    @Autowired
    private UserRepository userRepo;

    @Autowired
    private SubmissionRepository submissionRepo;

    @Autowired
    private CustomClassRepository customClassRepo;

    @Autowired
    private ClassItemRepository classItemRepo;

    // 1. DOSEN MEMBUAT KELAS BARU
    @PostMapping("/classes")
    public ResponseEntity<?> createClass(@RequestBody LmsClass newClass) {
        if (newClass.getKodeKelas() == null || newClass.getKodeKelas().isBlank()) {
            newClass.setKodeKelas("KLS-" + (System.currentTimeMillis() % 100000));
        }
        LmsClass saved = classRepo.save(newClass);

        List<User> allUsers = userRepo.findAll();
        for (User mhs : allUsers) {
            if ("MAHASISWA".equalsIgnoreCase(mhs.getRole())) {
                if (!enrollmentRepo.existsByClassIdAndMahasiswaId(saved.getId(), mhs.getId())) {
                    ClassEnrollment en = new ClassEnrollment();
                    en.setClassId(saved.getId());
                    en.setMahasiswaId(mhs.getId());
                    enrollmentRepo.save(en);
                }
            }
        }

        return ResponseEntity.ok(saved);
    }

    // 2. AMBIL DAFTAR KELAS DOSEN
    @GetMapping("/classes/dosen/{dosenId}")
    public List<LmsClass> getDosenClasses(@PathVariable Long dosenId) {
        return classRepo.findByDosenId(dosenId);
    }

    // 3. AMBIL DAFTAR KELAS MAHASISWA
    @GetMapping("/classes/mahasiswa/{mahasiswaId}")
    public ResponseEntity<?> getMahasiswaClasses(@PathVariable Long mahasiswaId) {
        var classIds = enrollmentRepo.findByMahasiswaId(mahasiswaId)
                .stream()
                .map(ClassEnrollment::getClassId)
                .collect(Collectors.toList());

        var result = classRepo.findAllById(classIds).stream().map(cls -> {
            var item = new HashMap<String, Object>();
            item.put("id", cls.getId());
            item.put("kodeKelas", cls.getKodeKelas());
            item.put("namaKelas", cls.getNamaKelas());
            item.put("semester", cls.getSemester());
            item.put("status", cls.getStatus());
            String namaDosen = userRepo.findById(cls.getDosenId())
                    .map(User::getNamaLengkap)
                    .orElse("Dosen Pengampu");
            item.put("namaDosen", namaDosen);
            return item;
        }).collect(Collectors.toList());

        return ResponseEntity.ok(result);
    }

    // 4. UPLOAD MATERI / MODUL BARU
    @PostMapping("/modules")
    public ResponseEntity<WeeklyModule> createModule(@RequestBody WeeklyModule module) {
        return ResponseEntity.ok(moduleRepo.save(module));
    }

    // 5. UPLOAD TUGAS BARU
    @PostMapping("/assignments")
    public ResponseEntity<Assignment> createAssignment(@RequestBody Map<String, Object> payload) {
        Assignment assignment = new Assignment();
        assignment.setClassId(Long.valueOf(payload.get("classId").toString()));
        assignment.setJudul(payload.get("judul").toString());
        assignment.setInstruksi(payload.getOrDefault("instruksi", "").toString());
        assignment.setDeadline(LocalDateTime.parse(payload.get("deadline").toString()));
        return ResponseEntity.ok(assignmentRepo.save(assignment));
    }

    // 6. UPLOAD QUIZ BARU
    @PostMapping("/quizzes")
    public ResponseEntity<Quiz> createQuiz(@RequestBody Map<String, Object> payload) {
        Quiz quiz = new Quiz();
        quiz.setClassId(Long.valueOf(payload.get("classId").toString()));
        quiz.setJudul(payload.get("judul").toString());
        quiz.setDurasiMenit(Integer.valueOf(payload.getOrDefault("durasiMenit", 60).toString()));
        quiz.setOpenAt(LocalDateTime.parse(payload.get("openAt").toString()));
        quiz.setCloseAt(LocalDateTime.parse(payload.get("closeAt").toString()));
        return ResponseEntity.ok(quizRepo.save(quiz));
    }

    // 7. BUAT TOPIK DISKUSI BARU
    @PostMapping("/discussions")
    public ResponseEntity<Discussion> createDiscussion(@RequestBody Discussion discussion) {
        return ResponseEntity.ok(discussionRepo.save(discussion));
    }

    // 8. AMBIL SEMUA ISI KELAS (MATERI, TUGAS, QUIZ, DISKUSI)
    @GetMapping("/classes/{classId}/content")
    public ResponseEntity<?> getClassContent(@PathVariable Long classId) {
        var data = new HashMap<String, Object>();
        data.put("kelas", classRepo.findById(classId).orElse(null));
        data.put("materi", moduleRepo.findByClassIdOrderByWeekNumberAsc(classId));
        data.put("tugas", assignmentRepo.findByClassIdOrderByDeadlineAsc(classId));
        data.put("quiz", quizRepo.findByClassIdOrderByOpenAtAsc(classId));
        data.put("diskusi", discussionRepo.findByClassIdOrderByCreatedAtDesc(classId));
        return ResponseEntity.ok(data);
    }

    // 9. AMBIL DAFTAR AKUN MAHASISWA ASLI (EMAIL & NAMA) DARI DATABASE
    @GetMapping("/students")
    public ResponseEntity<?> getAllStudents() {
        var students = userRepo.findAll().stream()
                .filter(u -> "MAHASISWA".equalsIgnoreCase(u.getRole()))
                .map(u -> {
                    var m = new HashMap<String, Object>();
                    m.put("id", u.getId());
                    m.put("nama", u.getNamaLengkap() != null ? u.getNamaLengkap() : u.getEmail());
                    m.put("email", u.getEmail());
                    return m;
                })
                .collect(Collectors.toList());
        return ResponseEntity.ok(students);
    }

    // 10. MAHASISWA MENGUMPULKAN TUGAS (SIMPAN / UPDATE KE TIDB + HAPUS DUPLIKAT)
    @PostMapping("/submissions")
    public ResponseEntity<?> submitWork(@RequestBody Map<String, Object> payload) {
        String classId = String.valueOf(payload.getOrDefault("classId", ""));
        String itemId = String.valueOf(payload.getOrDefault("itemId", ""));
        String email = String.valueOf(payload.getOrDefault("studentEmail", "")).trim();
        String name = String.valueOf(payload.getOrDefault("studentName", email)).trim();
        String status = String.valueOf(payload.getOrDefault("status", "Diserahkan")).trim();

        List<Submission> existingList = submissionRepo.findByClassIdAndItemId(classId, itemId).stream()
                .filter(s -> s.getStudentEmail() != null && s.getStudentEmail().trim().equalsIgnoreCase(email))
                .toList();

        Submission sub = existingList.isEmpty() ? new Submission() : existingList.get(0);
        if (existingList.size() > 1) {
            submissionRepo.deleteAll(existingList.subList(1, existingList.size()));
        }

        sub.setClassId(classId);
        sub.setItemId(itemId);
        sub.setStudentEmail(email);
        sub.setStudentName(name);
        sub.setStatus(status);
        sub.setSubmittedAt(String.valueOf(payload.getOrDefault("submittedAt", "Baru saja")));
        sub.setAnswerText(String.valueOf(payload.getOrDefault("answerText", "")));
        sub.setAttachmentsJson(String.valueOf(payload.getOrDefault("attachmentsJson", "[]")));

        return ResponseEntity.ok(submissionRepo.save(sub));
    }

    // 11. DOSEN MENGAMBIL DAFTAR PENGUMPULAN PADA PERTEMUAN TERTENTU
    @GetMapping("/submissions/{classId}/{itemId}")
    public ResponseEntity<?> getSubmissions(@PathVariable String classId, @PathVariable String itemId) {
        return ResponseEntity.ok(submissionRepo.findByClassIdAndItemId(classId, itemId));
    }

    // 12. DOSEN MENYIMPAN NILAI MAHASISWA
    @PostMapping("/submissions/{id}/grade")
    public ResponseEntity<?> gradeSubmission(@PathVariable Long id, @RequestBody Map<String, Object> payload) {
        return submissionRepo.findById(id).map(sub -> {
            sub.setGrade(String.valueOf(payload.getOrDefault("grade", "")));
            return ResponseEntity.ok(submissionRepo.save(sub));
        }).orElse(ResponseEntity.notFound().build());
    }

    // =========================================================================
    // 13. SINKRONISASI KELAS CUSTOM (HP <-> LAPTOP <-> DOSEN <-> MAHASISWA)
    // =========================================================================
    @GetMapping("/custom-classes")
    public ResponseEntity<List<CustomClass>> getAllCustomClasses() {
        return ResponseEntity.ok(customClassRepo.findAll());
    }

    @PostMapping("/custom-classes")
    public ResponseEntity<CustomClass> saveCustomClass(@RequestBody CustomClass customClass) {
        if (customClass.getId() == null || customClass.getId().isBlank()) {
            customClass.setId("cls-" + System.currentTimeMillis());
        }
        return ResponseEntity.ok(customClassRepo.save(customClass));
    }

    @DeleteMapping("/custom-classes/{id}")
    public ResponseEntity<?> deleteCustomClass(@PathVariable String id) {
        if (customClassRepo.existsById(id)) {
            customClassRepo.deleteById(id);
        }
        List<ClassItem> items = classItemRepo.findByClassId(id);
        if (!items.isEmpty()) {
            classItemRepo.deleteAll(items);
        }
        return ResponseEntity.ok(Map.of("deleted", true, "id", id));
    }

    // =========================================================================
    // 14. SINKRONISASI KONTEN PERTEMUAN / MODUL / QUIZ / DISKUSI PER KELAS
    // =========================================================================
    @GetMapping("/class-items/{classId}")
    public ResponseEntity<List<ClassItem>> getClassItems(@PathVariable String classId) {
        return ResponseEntity.ok(classItemRepo.findByClassId(classId));
    }

    @PostMapping("/class-items")
    public ResponseEntity<ClassItem> saveClassItem(@RequestBody ClassItem item) {
        if (item.getId() == null || item.getId().isBlank()) {
            item.setId("itm-" + System.currentTimeMillis());
        }
        return ResponseEntity.ok(classItemRepo.save(item));
    }

    @DeleteMapping("/class-items/{id}")
    public ResponseEntity<?> deleteClassItem(@PathVariable String id) {
        if (classItemRepo.existsById(id)) {
            classItemRepo.deleteById(id);
        }
        return ResponseEntity.ok(Map.of("deleted", true, "id", id));
    }
}
