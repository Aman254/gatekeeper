package api_management_service.repository;

import api_management_service.entity.ApiRoute;
import api_management_service.entity.OrganizationStatus;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface ApiRouteRepository extends JpaRepository<ApiRoute, Long> {

    List<ApiRoute> findAllByOrganizationId(Long organizationId);

    List<ApiRoute> findAllByActiveTrueAndOrganizationStatus(OrganizationStatus status);

    Optional<ApiRoute> findByIdAndOrganization(Long id, Long organizationId);

    boolean existsByOrganizationAndRouteId(Long organizationId, String routeId);

}
