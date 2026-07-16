package com.hospital.hospitalmanagement.mapper;

import com.hospital.hospitalmanagement.dto.DepartmentDto;
import com.hospital.hospitalmanagement.entity.Department;

public class DepartmentMapper {

    public static DepartmentDto entityToDto(Department department) {
        DepartmentDto dto = new DepartmentDto();
        dto.setId(department.getId());
        dto.setDepartmentName(department.getDepartmentName());
        dto.setActions(department.getActions());
        return dto;
    }

    public static Department dtoToEntity(DepartmentDto dto) {
        Department department = new Department();
        department.setId(dto.getId());
        department.setDepartmentName(dto.getDepartmentName());
        department.setActions(dto.getActions());
        return department;
    }
}
