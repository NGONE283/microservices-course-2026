
package sn.edu.uadb.ms_course;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.boot.health.actuate.HealthEndpoint;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api")
public class HealthController {

    private final HealthEndpoint healthEndpoint;

    @Value("${spring.application.name}")
    private String applicationName;

    @Value("${spring.application.version}")
    private String applicationVersion;

    public HealthController(HealthEndpoint healthEndpoint) {
        this.healthEndpoint = healthEndpoint;
    }

    @GetMapping("/health")
    public ResponseEntity<HealthResponse> health() {

        String status = healthEndpoint.health()
                .getStatus()
                .getCode();

        HealthResponse response = new HealthResponse(
                status,
                applicationName,
                applicationVersion
        );

        int httpStatus = switch (status) {
            case "DOWN", "OUT_OF_SERVICE" -> 503;
            default -> 200;
        };

        return ResponseEntity.status(httpStatus).body(response);
    }
}
