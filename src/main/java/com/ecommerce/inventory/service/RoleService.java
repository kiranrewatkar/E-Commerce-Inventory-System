package com.ecommerce.inventory.service;

import com.ecommerce.inventory.model.Role;

import java.util.List;

public interface RoleService {
    Role createRole(Role role);
    Role getRoleById(Long id);
    List<Role> getAllRoles();
    Role updateRole(Long id, Role role);
    void deleteRole(Long id);
    Role getRoleByName(String name);
}
