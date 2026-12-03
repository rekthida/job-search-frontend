
<template>
    <nav class="sticky top-0 z-50 w-full border-b border-gray-100 bg-white">
        <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div class="flex h-20 items-center justify-between">

                <!-- Logo -->
                <RouterLink to="/" class="flex items-center gap-2">
                    
                    <span class="text-2xl font-bold tracking-tight text-gray-900">
                        Job<span class="text-blue-600">Finder</span>
                    </span>
                </RouterLink>

                <!-- Desktop Navigation -->
                <div class="hidden items-center gap-8 md:flex">
                    <RouterLink
                        to="/"
                        class="nav-link"
                        active-class="nav-active"
                    >
                        Home
                    </RouterLink>

                    <RouterLink
                        to="/find-job"
                        class="nav-link"
                        active-class="nav-active"
                    >
                        Find Jobs
                    </RouterLink>

                    <RouterLink
                        to="/login"
                        class="nav-link"
                        active-class="nav-active"
                    >
                        My Applications
                    </RouterLink>

                    <RouterLink
                        to="/login"
                        class="nav-link"
                    >
                        Saved Jobs
                    </RouterLink>

                    <RouterLink
                        to="/login"
                        class="nav-link"
                    >
                        My Resumes
                    </RouterLink>

                    <RouterLink
                        to="/login"
                        class="nav-link"
                    >
                        My Profile
                    </RouterLink>
                </div>

                <!-- Auth Buttons -->
                <div class="hidden items-center gap-3 md:flex">
                    <RouterLink
                        to="/login"
                        class="rounded-lg px-5 py-2.5 text-sm font-semibold text-gray-700 transition hover:bg-gray-100"
                    >
                        Sign In
                    </RouterLink>

                    <RouterLink
                        to="/register"
                        class="rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700"
                    >
                        Create Account
                    </RouterLink>
                </div>

                <!-- Mobile Menu Button -->
                <button
                    @click="isMenuOpen = !isMenuOpen"
                    class="rounded-lg p-2 text-gray-700 hover:bg-gray-100 md:hidden"
                    aria-label="Toggle navigation menu"
                    :aria-expanded="isMenuOpen"
                >
                    <X v-if="isMenuOpen" :size="25" />
                    <Menu v-else :size="25" />
                </button>
            </div>

            <!-- Mobile Navigation -->
            <div
                v-if="isMenuOpen"
                class="border-t border-gray-100 py-5 md:hidden"
            >
                <div class="flex flex-col gap-1">

                    <RouterLink
                        v-for="item in navItems"
                        :key="item.name"
                        :to="item.to"
                        @click="isMenuOpen = false"
                        class="flex items-center gap-3 rounded-lg px-4 py-3 text-sm font-medium text-gray-600 transition hover:bg-blue-50 hover:text-blue-600"
                        active-class="bg-blue-50 text-blue-600"
                    >
                        <component :is="item.icon" :size="19" />
                        {{ item.name }}
                    </RouterLink>

                </div>

                <div class="mt-5 flex flex-col gap-3 border-t border-gray-100 pt-5">
                    <RouterLink
                        to="/login"
                        @click="isMenuOpen = false"
                        class="rounded-lg border border-gray-200 px-4 py-3 text-center text-sm font-semibold text-gray-700"
                    >
                        Sign In
                    </RouterLink>

                    <RouterLink
                        to="/register"
                        @click="isMenuOpen = false"
                        class="rounded-lg bg-blue-600 px-4 py-3 text-center text-sm font-semibold text-white hover:bg-blue-700"
                    >
                        Create Account
                    </RouterLink>
                </div>
            </div>
        </div>
    </nav>
</template>

<script setup>
import { ref } from "vue";

import {
    Menu,
    X,
    BriefcaseBusiness,
    House,
    Search,
    FileText,
    Bookmark,
    UserRound,
} from "lucide-vue-next";

const isMenuOpen = ref(false);

const navItems = [
    { name: "Home", to: "/", icon: House },
    { name: "Find Jobs", to: "/find-job", icon: Search },
    { name: "My Applications", to: "/login", icon: FileText },
    { name: "Saved Jobs", to: "/login", icon: Bookmark },
    { name: "My Resumes", to: "/login", icon: FileText },
    { name: "My Profile", to: "/login", icon: UserRound },
];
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
