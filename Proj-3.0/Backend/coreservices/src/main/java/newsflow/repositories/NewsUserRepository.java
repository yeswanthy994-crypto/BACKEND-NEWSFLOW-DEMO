package newsflow.repositories;

import java.util.List;
import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import newsflow.models.NewsUser;

@Repository
public interface NewsUserRepository extends JpaRepository<NewsUser, Long> {
    Optional<NewsUser> findByEmailIgnoreCase(String email);
    boolean existsByEmailIgnoreCase(String email);
    List<NewsUser> findByNameContainingIgnoreCaseOrEmailContainingIgnoreCase(String name, String email);

    @Modifying
    @Query(value = "UPDATE news_users SET role = 1 WHERE role IS NULL", nativeQuery = true)
    int repairNullRoles();

    @Modifying
    @Query(value = "UPDATE news_users SET status = 1 WHERE status IS NULL", nativeQuery = true)
    int repairNullStatuses();
}
