// package com.lms_poltekcwe.lms_backend.controller;

// import java.util.Collections;
// import java.util.HashMap;
// import java.util.Map;
// import java.util.Optional;
// import java.util.UUID;

// import org.springframework.beans.factory.annotation.Autowired;
// import org.springframework.http.HttpStatus;
// import org.springframework.http.ResponseEntity;
// import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
// import org.springframework.web.bind.annotation.CrossOrigin;
// import org.springframework.web.bind.annotation.GetMapping;
// import org.springframework.web.bind.annotation.PostMapping;
// import org.springframework.web.bind.annotation.RequestBody;
// import org.springframework.web.bind.annotation.RequestMapping;
// import org.springframework.web.bind.annotation.RestController;

// import com.google.api.client.googleapis.auth.oauth2.GoogleIdToken;
// import com.google.api.client.googleapis.auth.oauth2.GoogleIdTokenVerifier;
// import com.google.api.client.http.javanet.NetHttpTransport;
// import com.google.api.client.json.gson.GsonFactory;
// import com.lms_poltekcwe.lms_backend.entity.User;
// import com.lms_poltekcwe.lms_backend.repository.UserRepository;

// @RestController
// @RequestMapping("/api/auth")
// @CrossOrigin(origins = "*")
// public class AuthController {

//     @Autowired
//     private UserRepository userRepository;

//     private final BCryptPasswordEncoder passwordEncoder = new BCryptPasswordEncoder();

//     // 1. LOGIN MANUAL (NIM / NIDN / EMAIL + PASSWORD)
//     @PostMapping("/login")
//     public ResponseEntity<?> login(@RequestBody Map<String, String> payload) {
//         String identity = payload.getOrDefault("usernameOrNimNidn",
//                 payload.getOrDefault("username", payload.getOrDefault("identity", ""))).trim();
//         String password = payload.getOrDefault("password", "").trim();

//         Optional<User> userOpt = userRepository.findByUsernameOrNimNidn(identity);
//         if (userOpt.isEmpty()) {
//             userOpt = userRepository.findByEmail(identity.toLowerCase());
//         }
//         if (userOpt.isEmpty()) {
//             return ResponseEntity.status(HttpStatus.UNAUTHORIZED)
//                     .body(Map.of("message", "NIM/NIDN atau Email tidak ditemukan di database."));
//         }

//         User user = userOpt.get();
//         String storedHash = user.getPasswordHash();

//         boolean passwordCocok = storedHash != null && (
//                 storedHash.equals(password) ||
//                 (storedHash.startsWith("$2") && passwordEncoder.matches(password, storedHash))
//         );

//         if (!passwordCocok) {
//             return ResponseEntity.status(HttpStatus.UNAUTHORIZED)
//                     .body(Map.of("message", "Password yang Anda masukkan salah."));
//         }

//         Map<String, Object> response = new HashMap<>();
//         response.put("id", user.getId());
//         response.put("usernameOrNimNidn", user.getUsernameOrNimNidn());
//         response.put("namaLengkap", user.getNamaLengkap());
//         response.put("email", user.getEmail());
//         response.put("role", user.getRole());

//         return ResponseEntity.ok(response);
//     }

//     // 2. LOGIN GOOGLE OAUTH
//     @PostMapping("/google")
//     public ResponseEntity<?> loginWithGoogle(@RequestBody Map<String, String> payload) {
//         String idTokenString = payload.get("token");
//         String clientId = "1047565775377-80ir3b1bb1n8r7th3ch8ht9j1nuv1di7.apps.googleusercontent.com";

//         if (idTokenString == null || idTokenString.isBlank()) {
//             return ResponseEntity.badRequest()
//                     .body(Map.of("message", "Token Google tidak ditemukan dalam request."));
//         }

//         try {
//             GoogleIdTokenVerifier verifier = new GoogleIdTokenVerifier.Builder(
//                     new NetHttpTransport(), new GsonFactory())
//                     .setAudience(Collections.singletonList(clientId))
//                     .build();

//             GoogleIdToken idToken = verifier.verify(idTokenString);
//             if (idToken == null) {
//                 return ResponseEntity.status(HttpStatus.UNAUTHORIZED)
//                         .body(Map.of("message", "Token Google tidak valid."));
//             }

//             GoogleIdToken.Payload googlePayload = idToken.getPayload();
//             String email = googlePayload.getEmail().toLowerCase().trim();
//             String name = (String) googlePayload.get("name");

//             String detectedRole;
//             if (email.endsWith("@mhs.cwe.ac.id") || email.endsWith("@student.poltekcwe.ac.id")) {
//                 detectedRole = "MAHASISWA";
//             } else if (email.endsWith("@dosen.cwe.ac.id") || email.endsWith("@cwe.ac.id")
//                     || email.endsWith("@poltekcwe.ac.id") || email.equals("pebriansyaherwin@gmail.com")) {
//                 detectedRole = "DOSEN";
//             } else {
//                 return ResponseEntity.status(HttpStatus.FORBIDDEN)
//                         .body(Map.of("message", "Akses ditolak! Gunakan email institusi POLTEK CWE."));
//             }

//             final String finalRole = detectedRole;
//             User user = userRepository.findByEmail(email).orElseGet(() -> {
//                 User newUser = new User();
//                 newUser.setEmail(email);
//                 newUser.setUsernameOrNimNidn(email.split("@")[0]);
//                 newUser.setNamaLengkap(name != null ? name : email.split("@")[0]);
//                 newUser.setPasswordHash("GOOGLE_OAUTH_" + UUID.randomUUID());
//                 newUser.setRole(finalRole);
//                 newUser.setIsActive(true);
//                 return userRepository.save(newUser);
//             });

//             if (!finalRole.equals(user.getRole())) {
//                 user.setRole(finalRole);
//                 user = userRepository.save(user);
//             }

//             return ResponseEntity.ok(user);

//         } catch (Exception e) {
//             return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
//                     .body(Map.of("message", "Terjadi kesalahan server: " + e.getMessage()));
//         }
//     }

//     // 3. UPDATE NIM
//     @PostMapping("/update-nim")
//     public ResponseEntity<?> updateNim(@RequestBody Map<String, String> body) {
//         String email = body.get("email");
//         String nim = body.get("nim");
//         if (email == null || email.isBlank() || nim == null || nim.isBlank()) {
//             return ResponseEntity.badRequest().body(Map.of("message", "Email dan NIM wajib diisi"));
//         }
//         return userRepository.findByEmail(email.trim())
//             .map(user -> {
//                 user.setUsernameOrNimNidn(nim.trim());
//                 userRepository.save(user);
//                 return ResponseEntity.ok(Map.of(
//                     "message", "NIM berhasil disimpan",
//                     "nim", user.getUsernameOrNimNidn()
//                 ));
//             })
//             .orElseGet(() -> ResponseEntity.notFound().build());
//     }

//     // 4. GET MAP EMAIL -> NIM
//     @GetMapping("/users-nim")
//     public ResponseEntity<?> getUsersNim() {
//         Map<String, String> nimMap = new HashMap<>();
//         userRepository.findAll().forEach(user -> {
//             if (user.getEmail() != null && user.getUsernameOrNimNidn() != null) {
//                 nimMap.put(user.getEmail().toLowerCase(), user.getUsernameOrNimNidn());
//             }
//         });
//         return ResponseEntity.ok(nimMap);
//     }
// }

// ============================== new 


package com.lms_poltekcwe.lms_backend.controller;

import java.util.Collections;
import java.util.HashMap;
import java.util.Map;
import java.util.Optional;
import java.util.UUID;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.google.api.client.googleapis.auth.oauth2.GoogleIdToken;
import com.google.api.client.googleapis.auth.oauth2.GoogleIdTokenVerifier;
import com.google.api.client.http.javanet.NetHttpTransport;
import com.google.api.client.json.gson.GsonFactory;
import com.lms_poltekcwe.lms_backend.entity.User;
import com.lms_poltekcwe.lms_backend.repository.UserRepository;

@RestController
@RequestMapping("/api/auth")
@CrossOrigin(origins = "*")
public class AuthController {

    @Autowired
    private UserRepository userRepository;

    private final BCryptPasswordEncoder passwordEncoder = new BCryptPasswordEncoder();

    // 1. LOGIN MANUAL (NIM / NIDN / EMAIL + PASSWORD)
    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody Map<String, String> payload) {
        String identity = payload.getOrDefault("usernameOrNimNidn",
                payload.getOrDefault("username", payload.getOrDefault("identity", ""))).trim();
        String password = payload.getOrDefault("password", "").trim();

        Optional<User> userOpt = userRepository.findByUsernameOrNimNidn(identity);
        if (userOpt.isEmpty()) {
            userOpt = userRepository.findByEmail(identity.toLowerCase());
        }
        if (userOpt.isEmpty()) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED)
                    .body(Map.of("message", "NIM/NIDN atau Email tidak ditemukan di database."));
        }

        User user = userOpt.get();
        String storedHash = user.getPasswordHash();

        boolean passwordCocok = storedHash != null && (
                storedHash.equals(password) ||
                (storedHash.startsWith("$2") && passwordEncoder.matches(password, storedHash))
        );

        if (!passwordCocok) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED)
                    .body(Map.of("message", "Password yang Anda masukkan salah."));
        }

        Map<String, Object> response = new HashMap<>();
        response.put("id", user.getId());
        response.put("usernameOrNimNidn", user.getUsernameOrNimNidn());
        response.put("namaLengkap", user.getNamaLengkap());
        response.put("email", user.getEmail());
        response.put("role", user.getRole());

        return ResponseEntity.ok(response);
    }

    // 2. LOGIN GOOGLE OAUTH
    @PostMapping("/google")
    public ResponseEntity<?> loginWithGoogle(@RequestBody Map<String, String> payload) {
        String idTokenString = payload.get("token");
        String clientId = "1047565775377-80ir3b1bb1n8r7th3ch8ht9j1nuv1di7.apps.googleusercontent.com";

        if (idTokenString == null || idTokenString.isBlank()) {
            return ResponseEntity.badRequest()
                    .body(Map.of("message", "Token Google tidak ditemukan dalam request."));
        }

        try {
            GoogleIdTokenVerifier verifier = new GoogleIdTokenVerifier.Builder(
                    new NetHttpTransport(), new GsonFactory())
                    .setAudience(Collections.singletonList(clientId))
                    .build();

            GoogleIdToken idToken = verifier.verify(idTokenString);
            if (idToken == null) {
                return ResponseEntity.status(HttpStatus.UNAUTHORIZED)
                        .body(Map.of("message", "Token Google tidak valid."));
            }

            GoogleIdToken.Payload googlePayload = idToken.getPayload();
            String email = googlePayload.getEmail().toLowerCase().trim();
            String name = (String) googlePayload.get("name");

            String detectedRole;
            if (email.endsWith("@mhs.cwe.ac.id") || email.endsWith("@student.poltekcwe.ac.id")) {
                detectedRole = "MAHASISWA";
            } else if (email.endsWith("@cwe.ac.id")
                    || email.endsWith("@poltekcwe.ac.id")
                    || email.equals("pebriansyaherwin@gmail.com")
                    || email.equals("wahyuhidayatalamsyah@gmail.com")// dosen baris 1 akt 23
                    || email.equals("neysiafidia@gmail.com")         // dosen baris 2 akt 24
                    || email.equals("aleaalea418@gmail.com")         // dosen baris 3 akt 25
                    || email.equals("nisadestama@gmail.com")         // dosen baris 4 akt 26
                    || email.equals("ahmadrizal@cwe.ac.id")) {
                detectedRole = "DOSEN";
            } else {
                return ResponseEntity.status(HttpStatus.FORBIDDEN)
                        .body(Map.of("message", "Akses ditolak! Gunakan email institusi POLTEK CWE."));
            }

            final String finalRole = detectedRole;
            User user = userRepository.findByEmail(email).orElseGet(() -> {
                User newUser = new User();
                newUser.setEmail(email);
                newUser.setUsernameOrNimNidn(email.split("@")[0]);
                newUser.setNamaLengkap(name != null ? name : email.split("@")[0]);
                newUser.setPasswordHash("GOOGLE_OAUTH_" + UUID.randomUUID());
                newUser.setRole(finalRole);
                newUser.setIsActive(true);
                return userRepository.save(newUser);
            });

            if (!finalRole.equals(user.getRole())) {
                user.setRole(finalRole);
                user = userRepository.save(user);
            }

            return ResponseEntity.ok(user);

        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body(Map.of("message", "Terjadi kesalahan server: " + e.getMessage()));
        }
    }

    // 3. UPDATE NIM
    @PostMapping("/update-nim")
    public ResponseEntity<?> updateNim(@RequestBody Map<String, String> body) {
        String email = body.get("email");
        String nim = body.get("nim");
        if (email == null || email.isBlank() || nim == null || nim.isBlank()) {
            return ResponseEntity.badRequest().body(Map.of("message", "Email dan NIM wajib diisi"));
        }
        return userRepository.findByEmail(email.trim())
            .map(user -> {
                user.setUsernameOrNimNidn(nim.trim());
                userRepository.save(user);
                return ResponseEntity.ok(Map.of(
                    "message", "NIM berhasil disimpan",
                    "nim", user.getUsernameOrNimNidn()
                ));
            })
            .orElseGet(() -> ResponseEntity.notFound().build());
    }

    // 4. GET MAP EMAIL -> NIM
    @GetMapping("/users-nim")
    public ResponseEntity<?> getUsersNim() {
        Map<String, String> nimMap = new HashMap<>();
        userRepository.findAll().forEach(user -> {
            if (user.getEmail() != null && user.getUsernameOrNimNidn() != null) {
                nimMap.put(user.getEmail().toLowerCase(), user.getUsernameOrNimNidn());
            }
        });
        return ResponseEntity.ok(nimMap);
    }
}
