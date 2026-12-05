package api_management_service.controller;

import api_management_service.dto.requestDto.TenantOrganizationRequest;
import api_management_service.dto.responseDto.OrganizationResponse;
import api_management_service.service.OrganisationService;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/tenant/organization")
public class TenantOrganisationController {

    private final OrganisationService organisationService;

    public TenantOrganisationController(OrganisationService organisationService) {
        this.organisationService = organisationService;
    }

    // 1. get organization
    @GetMapping
    public ResponseEntity<OrganizationResponse> getOwnOrganization() {
        return ResponseEntity.ok(organisationService.getOwnOrganization());
    }

    // 2. update --> name of the organization
    @PutMapping
    public ResponseEntity<OrganizationResponse> updateOwnOrganization(@Valid @RequestBody TenantOrganizationRequest request) {
        return ResponseEntity.ok(organisationService.updateOwnOrganization(request));
    }

}
