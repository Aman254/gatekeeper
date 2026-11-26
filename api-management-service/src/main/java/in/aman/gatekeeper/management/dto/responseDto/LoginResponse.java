package in.aman.gatekeeper.management.dto.responseDto;

import lombok.AllArgsConstructor;
import lombok.Getter;

@Getter
@AllArgsConstructor
public class LoginResponse {
    
    private String token;
    private String tokenType;
    private long expressionsInSeconds;
    private String role;
    private Long organizationId;
}
