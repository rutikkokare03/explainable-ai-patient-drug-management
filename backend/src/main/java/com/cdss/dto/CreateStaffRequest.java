package com.cdss.dto;

import com.cdss.model.Role;
import jakarta.validation.constraints.NotNull;

public class CreateStaffRequest extends RegisterRequest {

    @NotNull
    private Role role;

    public Role getRole() { return role; }
    public void setRole(Role role) { this.role = role; }
}
