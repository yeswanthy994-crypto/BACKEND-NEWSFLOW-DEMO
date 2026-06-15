package newsflow.services;

import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import newsflow.repositories.NewsUserRepository;

@Service
public class StartupDataRepair implements CommandLineRunner {

    private final NewsUserRepository userRepository;

    public StartupDataRepair(NewsUserRepository userRepository) {
        this.userRepository = userRepository;
    }

    @Override
    @Transactional
    public void run(String... args) {
        userRepository.repairNullRoles();
        userRepository.repairNullStatuses();
    }
}
