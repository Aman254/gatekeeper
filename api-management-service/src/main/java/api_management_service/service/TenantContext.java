package api_management_service.service;

import api_management_service.entity.Organization;

import api_management_service.entity.OrganizationStatus;
import api_management_service.exception.ApiException;
import api_management_service.repository.OrganisationRepository;
import org.springframework.http.HttpStatus;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.oauth2.server.resource.authentication.JwtAuthenticationToken;
import org.springframework.stereotype.Component;

@Component
public class TenantContext {
    private final OrganisationRepository organisationRepository;

    public TenantContext(OrganisationRepository organisationRepository) {
        this.organisationRepository = organisationRepository;
    }

    public Organization getOrganization() {
        Authentication authentication = SecurityContextHolder.getContext().getAuthentication();

        if (!(authentication instanceof JwtAuthenticationToken)) {
            throw new ApiException(HttpStatus.FORBIDDEN, "Tenant identity is missing");
        }

        Long organizationId = ((JwtAuthenticationToken) authentication).getToken().getClaim("organizationId");

        if (organizationId == null) {
            throw new ApiException(HttpStatus.FORBIDDEN, "Tenant identity is missing");
        }

        Organization organization = organisationRepository.findById(organizationId).orElseThrow(() ->
                new ApiException(HttpStatus.FORBIDDEN, "Organization does not exist"));

        if (organization.getStatus() != OrganizationStatus.ACTIVE) {
            throw new ApiException(HttpStatus.FORBIDDEN, "The organization is not active");
        }

        return organization;
    }
}
