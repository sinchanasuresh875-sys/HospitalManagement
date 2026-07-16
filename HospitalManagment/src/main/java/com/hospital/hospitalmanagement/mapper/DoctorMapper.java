package com.hospital.hospitalmanagement.mapper;

import com.hospital.hospitalmanagement.dto.DoctorDto;
import com.hospital.hospitalmanagement.entity.Doctor;
public class DoctorMapper {


    public static DoctorDto entityToDto(Doctor doctor) {

        DoctorDto dto = new DoctorDto();

        dto.setId(doctor.getId());
        dto.setName(doctor.getName());
        dto.setSpecialization(doctor.getSpecialization());
        dto.setEmail(doctor.getEmail());
        dto.setAvailability(doctor.getAvailability());
        dto.setExperience(doctor.getExperience());

        return dto;
    }


    public static Doctor dtoToEntity(DoctorDto dto) {

        Doctor doctor = new Doctor();

        doctor.setId(dto.getId());
        doctor.setName(dto.getName());
        doctor.setSpecialization(dto.getSpecialization());
        doctor.setEmail(dto.getEmail());
        doctor.setAvailability(dto.getAvailability());
        doctor.setExperience(dto.getExperience());

        return doctor;
    }
}