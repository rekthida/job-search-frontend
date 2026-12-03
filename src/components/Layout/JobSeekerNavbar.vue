<template>
    <nav class="sticky top-0 z-50 w-full border-b border-gray-100 bg-white">
        <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div class="flex h-20 items-center justify-between">

                <!-- Logo -->
                <RouterLink to="/home" class="flex items-center gap-2">
                    <span class="text-2xl font-bold tracking-tight text-gray-900">
                        Job<span class="text-blue-600">Finder</span>
                    </span>
                </RouterLink>

                <!-- Desktop Navigation -->
                <div class="hidden items-center gap-8 md:flex">
                    <RouterLink to="/home" class="nav-link" active-class="nav-active">
                        Home
                    </RouterLink>

                    <RouterLink to="/job-seeker/find-job" class="nav-link" active-class="nav-active">
                        Find Jobs
                    </RouterLink>

                    <RouterLink to="/my-application" class="nav-link" active-class="nav-active">
                        My Applications
                    </RouterLink>

                    <RouterLink to="/saved-job" class="nav-link">
                        Saved Jobs
                    </RouterLink>

                    <RouterLink to="/my-resume" class="nav-link">
                        My Resumes
                    </RouterLink>

                    <!-- Profile Image -->
                    <RouterLink to="/profile" class="flex items-center">
                        <img :src="profileImage" alt="My Profile"
                            class="h-10 w-10 rounded-full border-2 border-gray-200 object-cover transition hover:border-blue-500" />
                    </RouterLink>
                </div>

                <!-- Mobile Menu Button -->
                <RouterLink to="/profile" class="md:hidden">
                    <img :src="profileImage" alt="Profile"
                        class="h-10 w-10 rounded-full border-2 border-gray-200 object-cover hover:border-blue-500" />
                </RouterLink>

            </div>



        </div>
    </nav>
</template>

<script setup>
import { ref } from "vue";
// Replace with your API user's profile image
const profileImage = ref(
    localStorage.getItem("profile_image") ||
    "https://ui-avatars.com/api/?name=User&background=dbeafe&color=2563eb"
);
</script>

<style scoped>
.nav-link {
    font-size: 0.875rem;
    font-weight: 500;
    color: #4b5563;
    transition: color 200ms;
}

.nav-link:hover {
    color: #2563eb;
}

.nav-active {
    font-weight: 600;
    color: #2563eb;
}
</style>
