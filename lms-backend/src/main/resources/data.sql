spring.sql.init.mode=always
spring.jpa.defer-datasource-initialization=true


INSERT IGNORE INTO users (username_or_nim_nidn, nama_lengkap, email, password_hash, role, is_active) VALUES
('admin', 'Administrator POLTEK CWE', 'admin@poltekcwe.ac.id', 'admin123', 'ADMIN', TRUE),
('0412088901', 'Pak Rizal, S.Kom., M.Kom.', 'rizal@poltekcwe.ac.id', 'dosen123', 'DOSEN', TRUE),
('202415012', 'Erwin Pebriansyah', '202415012@student.poltekcwe.ac.id', 'mhs123', 'MAHASISWA', TRUE);
