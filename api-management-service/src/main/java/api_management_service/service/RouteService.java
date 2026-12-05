package api_management_service.service;

import api_management_service.dto.requestDto.RouteRequest;
import api_management_service.dto.responseDto.RouteResponse;
import api_management_service.entity.Organization;
import api_management_service.exception.ApiException;
import api_management_service.repository.ApiRouteRepository;
import api_management_service.repository.ControlPlaneAuditRecordRepository;
import api_management_service.repository.RouteConfigurationVersionRepository;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import tools.jackson.databind.ObjectMapper;

import java.net.URI;

@Service
public class RouteService {
    private final ApiRouteRepository apiRouteRepository;
    private final RouteConfigurationVersionRepository versionRepository;
    private final ControlPlaneAuditRecordRepository auditRecordRepository;
    private final TenantContext tenantContext;
    private final AuditService auditService;
    private final ObjectMapper objectMapper;

    public RouteService(ApiRouteRepository apiRouteRepository,
                        RouteConfigurationVersionRepository versionRepository,
                        ControlPlaneAuditRecordRepository auditRecordRepository, TenantContext tenantContext,
                        AuditService auditService, ObjectMapper objectMapper) {
        this.apiRouteRepository = apiRouteRepository;
        this.versionRepository = versionRepository;
        this.auditRecordRepository = auditRecordRepository;
        this.tenantContext = tenantContext;
        this.auditService = auditService;
        this.objectMapper = objectMapper;
    }

    @Transactional
    public RouteResponse create(RouteRequest request) {
        long startedAt = System.nanoTime();

        Organization organization = tenantContext.getOrganization();

    }

    // Common methods
    private void validate(RouteRequest request, Organization organization) {
        String tenantPrefix = "/" + organization.getSlug() + "/";

        if (!request.getPathPattern().startsWith(tenantPrefix)) {
            throw new ApiException(HttpStatus.BAD_REQUEST, "pathPattern must start with the tenant prefix " + tenantPrefix);
        }

        if (!request.getTargetPathPrefix().startsWith("/")) {
            throw new ApiException(HttpStatus.BAD_REQUEST, "targetPathPrefix must start with /");
        }

        try {
            URI uri = URI.create(request.getTargetBaseUrl());
            if (!"http".equalsIgnoreCase(uri.getScheme()) && !"https".equalsIgnoreCase(uri.getScheme())) {
                throw new IllegalArgumentException();
            }
        } catch (IllegalArgumentException exception) {
            throw new ApiException(HttpStatus.BAD_REQUEST, "targetBaseUrl must be a valid HTTP or HTTPS URL");
        }

        
    }
}
