package com.lms_poltekcwe.lms_backend.controller;

import java.time.LocalDateTime;
import java.util.*;
import java.util.stream.Collectors;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.lms_poltekcwe.lms_backend.entity.*;
import com.lms_poltekcwe.lms_backend.repository.*;

@RestController
@RequestMapping("/api/lms")
@CrossOrigin(origins = "*")
public class LmsContentController {

    @Autowired private LmsClassRepository classRepo;
    @Autowired private ClassEnrollmentRepository enrollmentRepo;
    @Autowired private WeeklyModuleRepository moduleRepo;
    @Autowired private AssignmentRepository assignmentRepo;
    @Autowired private QuizRepository quizRepo;
    @Autowired private DiscussionRepository discussionRepo;
    @Autowired private UserRepository userRepo;

    // 1. DOSEN MEMBUAT KELAS BARU
    @PostMapping("/classes")
    public ResponseEntity<?> createClass(@RequestBody LmsClass newClass) {
        if (newClass.getKodeKelas() == null || newClass.getKodeKelas().isBlank()) {
            newClass.setKodeKelas("KLS-" + System.currentTimeMillis() % 100000);
        }
        LmsClass saved = classRepo.save(newClass);

        // Otomatis daftarkan mahasiswa aktif agar kelas langsung tampil di dashboard mahasiswa
        userRepo.findAll().stream()
                .filter(u -> "MAHASISWA".equalsIgnoreCase(u.getRole()))
                .forEach(mhs -> {
                    if (!enrollmentRepo.existsByClassIdAndMahasiswaId(saved.getId(), mhs.getId())) {
                        ClassEnrollment en = new ClassEnrollment();
                        en.setClassId(saved.getId());
                        en.setMahasiswaId(mhs.getId());
                        enrollmentRepo.save(en);
                    }
                });

        return ResponseEntity.ok(saved);
    }

    // 2. AMBIL DAFTAR KELAS DOSEN
    @GetMapping("/classes/dosen/{dosenId}")
    public List<LmsClass> getDosenClasses(@PathVariable Long dosenId) {
        return classRepo.findByDosenId(dosenId);
    }

    // 3. AMBIL DAFTAR KELAS MAHASISWA
    @GetMapping("/classes/mahasiswa/{mahasiswaId}")
    public List> getMahasiswaClasses(@PathVariable Long mahasiswaId) {
        List<Long> classIds = enrollmentRepo.findByMahasiswaId(mahasiswaId)
                .stream().map(ClassEnrollment::getClassId).collect(Collectors.toList());

        return classRepo.findAllById(classIds).stream().map(cls -> {
            Map<String, Object> item = new HashMap<>();
            item.put("id", cls.getId());
            item.put("kodeKelas", cls.getKodeKelas());
            item.put("namaKelas", cls.getNamaKelas());
            item.put("semester", cls.getSemester());
            item.put("status", cls.getStatus());
            String namaDosen = userRepo.findById(cls.getDosenId())
                    .map(User::getNamaLengkap).orElse("Dosen Pengampu");
            item.put("namaDosen", namaDosen);
            return item;
        }).collect(Collectors.toList());
    }

    // 4. UPLOAD MATERI / MODUL BARU
    @PostMapping("/modules")
    public ResponseEntity<WeeklyModule> createModule(@RequestBody WeeklyModule module) {
        return ResponseEntity.ok(moduleRepo.save(module));
    }

    // 5. UPLOAD TUGAS BARU
    @PostMapping("/assignments")
    public ResponseEntity<Assignment> createAssignment(@RequestBody Map<String, Object> payload) {
        Assignment a = new Assignment();
        a.setClassId(Long.valueOf(payload.get("classId").toString()));
        a.setJudul(payload.get("judul").toString());
        a.setInstruksi(payload.getOrDefault("instruksi", "").toString());
        a.setDeadline(LocalDateTime.parse(payload.get("deadline").toString()));
        return ResponseEntity.ok(assignmentRepo.save(a));
    }

    // 6. UPLOAD QUIZ BARU
    @PostMapping("/quizzes")
    public ResponseEntity<Quiz> createQuiz(@RequestBody Map<String, Object> payload) {
        Quiz q = new Quiz();
        q.setClassId(Long.valueOf(payload.get("classId").toString()));
        q.setJudul(payload.get("judul").toString());
        q.setDurasiMenit(Integer.valueOf(payload.getOrDefault("durasiMenit", 60).toString()));
        q.setOpenAt(LocalDateTime.parse(payload.get("openAt").toString()));
        q.setCloseAt(LocalDateTime.parse(payload.get("closeAt").toString()));
        return ResponseEntity.ok(quizRepo.save(q));
    }

    // 7. BUAT TOPIK DISKUSI BARU
    @PostMapping("/discussions")
    public ResponseEntity<Discussion> createDiscussion(@RequestBody Discussion discussion) {
        return ResponseEntity.ok(discussionRepo.save(discussion));
    }

    // 8. AMBIL SEMUA ISI KELAS (MATERI, TUGAS, QUIZ, DISKUSI) UNTUK MAHASISWA & DOSEN
    @GetMapping("/classes/{classId}/content")
    public ResponseEntity> getClassContent(@PathVariable Long classId) {
        Map<String, Object> data = new HashMap<>();
        data.put("kelas", classRepo.findById(classId).orElse(null));
        data.put("materi", moduleRepo.findByClassIdOrderByWeekNumberAsc(classId));
        data.put("tugas", assignmentRepo.findByClassIdOrderByDeadlineAsc(classId));
        data.put("quiz", quizRepo.findByClassIdOrderByOpenAtAsc(classId));
        data.put("diskusi", discussionRepo.findByClassIdOrderByCreatedAtDesc(classId));
        return ResponseEntity.ok(data);
    }
}
