package com.hospital.hospitalmanagement.service.impl;

import com.hospital.hospitalmanagement.dto.DepartmentDto;
import com.hospital.hospitalmanagement.entity.Department;
import com.hospital.hospitalmanagement.mapper.DepartmentMapper;
import com.hospital.hospitalmanagement.repository.DepartmentRepository;
import com.hospital.hospitalmanagement.service.DepartmentService;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
public class DepartmentServiceImpl implements DepartmentService {

    private final DepartmentRepository departmentRepository;

    public DepartmentServiceImpl(DepartmentRepository departmentRepository) {
        this.departmentRepository = departmentRepository;
    }

    @Override
    public DepartmentDto createDepartment(DepartmentDto departmentDto) {
        if (departmentDto.getActions() == null || departmentDto.getActions().trim().isEmpty()) {
            departmentDto.setActions("add, delete");
        }
        Department department = DepartmentMapper.dtoToEntity(departmentDto);
        Department savedDepartment = departmentRepository.save(department);
        return DepartmentMapper.entityToDto(savedDepartment);
    }

    @Override
    public DepartmentDto getDepartmentById(Long id) {
        Department department = departmentRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Department not found with id: " + id));
        return DepartmentMapper.entityToDto(department);
    }

    @Override
    public List<DepartmentDto> getAllDepartments() {
        List<Department> departments = departmentRepository.findAll();
        return departments.stream()
                .map(DepartmentMapper::entityToDto)
                .collect(Collectors.toList());
    }

    @Override
    public void deleteDepartment(Long id) {
        Department department = departmentRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Department not found with id: " + id));
        departmentRepository.delete(department);
    }
}
