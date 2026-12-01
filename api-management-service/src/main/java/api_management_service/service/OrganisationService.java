package api_management_service.service;

import api_management_service.dto.requestDto.OrganizationRequest;
import api_management_service.dto.responseDto.OrganizationResponse;
import api_management_service.dto.responseDto.OrganizationStatusRequest;
import api_management_service.entity.Organization;
import api_management_service.entity.OrganizationStatus;
import api_management_service.exception.ApiException;
import api_management_service.repository.OrganisationRepository;
import org.springframework.cglib.core.Local;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

@Service
public class OrganisationService {

    private final OrganisationRepository organisationRepository;

    public OrganisationService(OrganisationRepository organisationRepository) {
        this.organisationRepository = organisationRepository;
    }

    @Transactional
    public OrganizationResponse create(OrganizationRequest request) {
        long startedAt = System.nanoTime();

        checkUnique(request.getName(), request.getSlug(), null);

        Organization organization = new Organization();
        organization.setName(request.getName());
        organization.setSlug(request.getSlug());
        organization.setStatus(OrganizationStatus.PENDING);
        organization.setCreated_at(LocalDateTime.now());
        organization.setUpdated_at(LocalDateTime.now());

        organisationRepository.save(organization);

        // Add Audit service later:

        return OrganizationResponse.from(organization);
    }

    @Transactional(readOnly = true)
    public List<OrganizationResponse> findAll() {
        List<OrganizationResponse> response = new ArrayList<>();

        for (Organization organization : organisationRepository.findAllByStatusNot(OrganizationStatus.DELETED)) {
            response.add(OrganizationResponse.from(organization));
        }
        return response;
    }

    @Transactional(readOnly = true)
    public OrganizationResponse findById(Long id) {
        return OrganizationResponse.from(getOrganization(id));
    }

    @Transactional
    public OrganizationResponse update(Long id, OrganizationRequest request) {
        long startedAt = System.nanoTime();
        Organization organization = getOrganization(id);
        checkUnique(request.getName(), request.getSlug(), id);
        organization.setName(request.getName());
        organization.setSlug(request.getSlug());
        organization.setUpdated_at(LocalDateTime.now());

        return OrganizationResponse.from(organization);
    }

    @Transactional
    public OrganizationResponse changeStatus(Long id, OrganizationStatusRequest request) {
        long startedAt = System.nanoTime();
        Organization organization = getOrganization(id);

        if (request.getStatus() == OrganizationStatus.DELETED) {
            throw new ApiException(HttpStatus.BAD_REQUEST, "Use DELETE to soft-delete and organization");
        }

        organization.setStatus(request.getStatus());
        organization.setUpdated_at(LocalDateTime.now());

        return OrganizationResponse.from(organization);
    }

    public void delete(Long id) {
        long startedAt = System.nanoTime();
        Organization organization = getOrganization(id);

        organization.setStatus(OrganizationStatus.DELETED);
        organization.setDeleted_at(LocalDateTime.now());
        organization.setUpdated_at(LocalDateTime.now());

    }

    // Common functionalities
    private Organization getOrganization(Long id) {
        return organisationRepository.findByIdAndStatusNot(id, OrganizationStatus.DELETED).orElseThrow(() ->
                new ApiException(HttpStatus.NOT_FOUND, "Organization not found with: " + id));
    }

    public void checkUnique(String name, String slug, Long currentId) {
        if (organisationRepository.existsByNameIgnoreCase(name)) {
            Organization current = currentId == null ? null : organisationRepository.findById(currentId).orElse(null);

            if (current == null || !current.getName().equalsIgnoreCase(name)) {
                throw new ApiException(HttpStatus.CONFLICT, "Organization name already exists");
            }
        }


        if (organisationRepository.existsBySlugIgnoreCase(slug)) {
            Organization current = currentId == null ? null : organisationRepository.findById(currentId).orElse(null);

            if (current == null || !current.getSlug().equalsIgnoreCase(slug)) {
                throw new ApiException(HttpStatus.CONFLICT, "Organization slug already exists");
            }
        }
    }


}
