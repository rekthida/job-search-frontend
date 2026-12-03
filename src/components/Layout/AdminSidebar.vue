
<template>
    <div>
        <!-- Mobile Overlay -->
        <Transition name="fade">
            <div
                v-if="isMobileOpen"
                @click="isMobileOpen = false"
                class="fixed inset-0 z-40 bg-gray-900/50 backdrop-blur-sm lg:hidden"
            ></div>
        </Transition>

        <!-- Mobile Menu Button -->
        <button
            @click="isMobileOpen = !isMobileOpen"
            class="fixed left-4 top-4 z-50 flex h-11 w-11 items-center justify-center rounded-xl border border-gray-200 bg-white text-gray-700 shadow-sm lg:hidden"
        >
            <Menu v-if="!isMobileOpen" :size="22" />
            <X v-else :size="22" />
        </button>

        <!-- Sidebar -->
        <aside
            :class="[
                'fixed inset-y-0 left-0 z-50 flex h-screen w-72 flex-col border-r border-gray-100 bg-white transition-transform duration-300 lg:sticky lg:top-0 lg:z-30 lg:translate-x-0',
                isMobileOpen ? 'translate-x-0' : '-translate-x-full'
            ]"
        >
            <!-- Logo -->
            <div class="flex h-20 shrink-0 items-center justify-between border-b border-gray-100 px-6">
                <RouterLink to="/dashboard" class="flex items-center gap-3">
                    <div class="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-600 text-white shadow-lg shadow-blue-200">
                        <BriefcaseBusiness :size="23" />
                    </div>

                    <div>
                        <h1 class="text-xl font-extrabold tracking-tight text-gray-900">
                            Job<span class="text-blue-600">Finder</span>
                        </h1>
                        <p class="text-[11px] font-medium tracking-wide text-gray-400">
                            ADMINISTRATION PANEL
                        </p>
                    </div>
                </RouterLink>

                <button
                    @click="isMobileOpen = false"
                    class="rounded-lg p-2 text-gray-400 hover:bg-gray-100 lg:hidden"
                >
                    <X :size="20" />
                </button>
            </div>

            <!-- Navigation -->
            <nav class="flex-1 overflow-y-auto px-4 py-6">

                <!-- Overview -->
                <p class="mb-3 px-3 text-[11px] font-bold uppercase tracking-[0.15em] text-gray-400">
                    Overview
                </p>

                <RouterLink
                    to="/dashboard"
                    @click="closeMobile"
                    class="sidebar-link"
                    active-class="sidebar-active"
                >
                    <LayoutDashboard :size="19" />
                    <span>Dashboard</span>
                </RouterLink>

                <!-- Management -->
                <p class="mb-3 mt-8 px-3 text-[11px] font-bold uppercase tracking-[0.15em] text-gray-400">
                    Management
                </p>

                <RouterLink
                    v-for="item in managementLinks"
                    :key="item.path"
                    :to="item.path"
                    @click="closeMobile"
                    class="sidebar-link"
                    active-class="sidebar-active"
                >
                    <component :is="item.icon" :size="19" />
                    <span>{{ item.label }}</span>
                </RouterLink>

                <!-- Documents -->
                <p class="mb-3 mt-8 px-3 text-[11px] font-bold uppercase tracking-[0.15em] text-gray-400">
                    Documents & Applications
                </p>

                <RouterLink
                    v-for="item in documentLinks"
                    :key="item.path"
                    :to="item.path"
                    @click="closeMobile"
                    class="sidebar-link"
                    active-class="sidebar-active"
                >
                    <component :is="item.icon" :size="19" />
                    <span>{{ item.label }}</span>
                </RouterLink>
            </nav>

            <!-- Bottom Profile -->
            <div class="shrink-0 border-t border-gray-100 p-4">

                <RouterLink
                    to="/admin-profile"
                    @click="closeMobile"
                    class="mb-3 flex items-center gap-3 rounded-xl p-3 transition hover:bg-gray-50"
                >
                    <img
                        :src="adminAvatar"
                        alt="Admin Profile"
                        class="h-11 w-11 rounded-full border-2 border-blue-100 object-cover"
                    />

                    <div class="min-w-0 flex-1">
                        <p class="truncate text-sm font-bold text-gray-800">
                            {{ adminName }}
                        </p>
                        <p class="text-xs text-gray-400">
                            Administrator
                        </p>
                    </div>

                    <ChevronRight :size="17" class="text-gray-400" />
                </RouterLink>

                <!-- Logout -->
                <button
                    @click="logout"
                    class="flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold text-red-500 transition hover:bg-red-50"
                >
                    <LogOut :size="19" />
                    <span>Sign Out</span>
                </button>

                <p class="mt-4 text-center text-[10px] text-gray-400">
                    JobFinder Admin v1.0.0
                </p>
            </div>
        </aside>
    </div>
</template>

<script setup>
import { ref, computed } from "vue";
import { useRouter } from "vue-router";

import {
    LayoutDashboard,
    Tags,
    Building2,
    Briefcase,
    Users,
    FileText,
    ClipboardList,
    Bookmark,
    LogOut,
    Menu,
    X,
    ChevronRight,
    BriefcaseBusiness
} from "lucide-vue-next";

const router = useRouter();

const isMobileOpen = ref(false);

// Admin information
const user = computed(() => {
    try {
        return JSON.parse(localStorage.getItem("user") || "{}");
    } catch {
        return {};
    }
});

const adminName = computed(() => user.value.name || "Admin");

const adminAvatar = computed(() =>
    user.value.avatar ||
    `https://ui-avatars.com/api/?name=${encodeURIComponent(adminName.value)}&background=dbeafe&color=2563eb`
);

// Management navigation
const managementLinks = [
    { label: "Categories", path: "/categories", icon: Tags },
    { label: "Companies", path: "/companies", icon: Building2 },
    { label: "Jobs", path: "/jobs", icon: Briefcase },
    { label: "Job Seeker Profiles", path: "/job-seeker-profiles", icon: Users },
];

// Document navigation
const documentLinks = [
    { label: "Resumes", path: "/resumes", icon: FileText },
    { label: "Applications", path: "/applications", icon: ClipboardList },
    { label: "Saved Jobs", path: "/saved-jobs", icon: Bookmark },
];

const closeMobile = () => {
    isMobileOpen.value = false;
};

// Logout
const logout = () => {
    const confirmed = window.confirm("Are you sure you want to sign out?");

    if (!confirmed) return;

    localStorage.removeItem("token");
    localStorage.removeItem("user");

    router.push("/login");
};
</script>

<style scoped>
.sidebar-link {
    display: flex;
    align-items: center;
    gap: 12px;
    padding: 11px 13px;
    margin-bottom: 5px;
    border-radius: 10px;
    font-size: 14px;
    font-weight: 500;
    color: #64748b;
    transition: all 0.2s ease;
}

.sidebar-link:hover {
    background-color: #f8fafc;
    color: #2563eb;
}

.sidebar-active {
    background-color: #eff6ff;
    color: #2563eb;
    font-weight: 700;
    box-shadow: inset 3px 0 0 #2563eb;
}

.fade-enter-active,
.fade-leave-active {
    transition: opacity 0.25s ease;
}

.fade-enter-from,
.fade-leave-to {
    opacity: 0;
}

/* Custom scrollbar */
nav::-webkit-scrollbar {
    width: 4px;
}

nav::-webkit-scrollbar-thumb {
    background: #e2e8f0;
    border-radius: 10px;
}
</style>
