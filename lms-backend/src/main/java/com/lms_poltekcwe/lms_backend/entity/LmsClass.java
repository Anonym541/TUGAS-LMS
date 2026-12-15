package com.lms_poltekcwe.lms_backend.entity;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;

@Entity
@Table(name = "classes")
public class LmsClass {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "kode_kelas", nullable = false, unique = true)
    private String kodeKelas;

    @Column(name = "nama_kelas", nullable = false)
    private String namaKelas;

    @Column(name = "dosen_id", nullable = false)
    private Long dosenId;

    @Column(nullable = false)
    private String semester;

    private String status = "AKTIF";

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public String getKodeKelas() { return kodeKelas; }
    public void setKodeKelas(String kodeKelas) { this.kodeKelas = kodeKelas; }
    public String getNamaKelas() { return namaKelas; }
    public void setNamaKelas(String namaKelas) { this.namaKelas = namaKelas; }
    public Long getDosenId() { return dosenId; }
    public void setDosenId(Long dosenId) { this.dosenId = dosenId; }
    public String getSemester() { return semester; }
    public void setSemester(String semester) { this.semester = semester; }
    public String getStatus() { return status; }
    public void setStatus(String status) { this.status = status; }
}
