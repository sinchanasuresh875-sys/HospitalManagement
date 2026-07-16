package com.hospital.hospitalmanagment;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.hospital.hospitalmanagement.dto.DepartmentDto;
import com.hospital.hospitalmanagement.HospitalManagementApplication;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.http.MediaType;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.test.web.servlet.MvcResult;
import org.springframework.transaction.annotation.Transactional;

import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;
import static org.junit.jupiter.api.Assertions.*;

@SpringBootTest(classes = HospitalManagementApplication.class)
@AutoConfigureMockMvc
@Transactional
class DepartmentControllerTests {

    @Autowired
    private MockMvc mockMvc;

    @Autowired
    private ObjectMapper objectMapper;

    @Test
    void testCreateGetAndDeleteDepartment() throws Exception {
        // 1. Create a Department (Add action)
        DepartmentDto departmentDto = DepartmentDto.builder()
                .departmentName("Cardiology")
                .build();

        MvcResult createResult = mockMvc.perform(post("/api/departments")
                .contentType(MediaType.APPLICATION_JSON)
                .content(objectMapper.writeValueAsString(departmentDto)))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.id").exists())
                .andExpect(jsonPath("$.departmentName").value("Cardiology"))
                .andExpect(jsonPath("$.actions").value("add, delete"))
                .andReturn();

        String responseContent = createResult.getResponse().getContentAsString();
        DepartmentDto createdDepartment = objectMapper.readValue(responseContent, DepartmentDto.class);
        Long departmentId = createdDepartment.getId();
        assertNotNull(departmentId);

        // 2. Get Department by ID
        mockMvc.perform(get("/api/departments/" + departmentId))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.id").value(departmentId))
                .andExpect(jsonPath("$.departmentName").value("Cardiology"))
                .andExpect(jsonPath("$.actions").value("add, delete"));

        // 3. Get all Departments
        mockMvc.perform(get("/api/departments"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$").isArray())
                .andExpect(jsonPath("$[?(@.id == " + departmentId + ")].departmentName").value("Cardiology"))
                .andExpect(jsonPath("$[?(@.id == " + departmentId + ")].actions").value("add, delete"));

        // 4. Delete Department (Delete action)
        mockMvc.perform(delete("/api/departments/" + departmentId))
                .andExpect(status().isOk())
                .andExpect(content().string("Department deleted successfully!"));

        // 5. Verify it is deleted (Get should return NOT_FOUND (404) or similar exception)
        mockMvc.perform(get("/api/departments/" + departmentId))
                .andExpect(status().isNotFound());
    }

    @Test
    void testCreateDepartmentValidation() throws Exception {
        // Department name is too short / blank
        DepartmentDto invalidDepartment = DepartmentDto.builder()
                .departmentName("")
                .build();

        mockMvc.perform(post("/api/departments")
                .contentType(MediaType.APPLICATION_JSON)
                .content(objectMapper.writeValueAsString(invalidDepartment)))
                .andExpect(status().isBadRequest())
                .andExpect(jsonPath("$.errors.departmentName").exists());
    }
}
