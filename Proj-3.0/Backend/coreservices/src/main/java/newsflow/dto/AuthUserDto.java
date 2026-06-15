package newsflow.dto;

import java.time.Instant;

import newsflow.models.NewsUser;

public class AuthUserDto {
    private Long id;
    private String name;
    private String phone;
    private String email;
    private String avatar;
    private int role;
    private int status;
    private Instant joinedAt;

    public AuthUserDto(NewsUser user) {
        this.id = user.getId();
        this.name = user.getName();
        this.phone = user.getPhone();
        this.email = user.getEmail();
        this.avatar = user.getName() == null || user.getName().isBlank()
                ? user.getEmail().substring(0, 1).toUpperCase()
                : user.getName().substring(0, 1).toUpperCase();
        this.role = user.getRole();
        this.status = user.getStatus();
        this.joinedAt = user.getJoinedAt();
    }

    public Long getId() { return id; }
    public String getName() { return name; }
    public String getPhone() { return phone; }
    public String getEmail() { return email; }
    public String getAvatar() { return avatar; }
    public int getRole() { return role; }
    public int getStatus() { return status; }
    public Instant getJoinedAt() { return joinedAt; }
}
