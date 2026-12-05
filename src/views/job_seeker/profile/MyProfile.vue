<script setup>
import { useAuthStore } from '@/stores/auth'
import {
    UserRound,
    Mail,
    Phone,
    MapPin,
    BriefcaseBusiness,
    GraduationCap,
    FileText,
    ArrowLeft,
    Pencil,
} from 'lucide-vue-next'

const authStore = useAuthStore()

</script>

<template>
    <div class="min-h-screen bg-gray-50 p-4 sm:p-6 lg:p-8">

        <div v-if="authStore.user" class="max-w-6xl mx-auto">
            <div class="mb-6">
                <RouterLink to="/home">
                <button
                    class="inline-flex items-center gap-2 text-sm font-medium text-gray-500 hover:text-blue-600 transition">
                    <ArrowLeft :size="18" />
                    Back
                </button>
                </RouterLink>
            </div>

            <!-- Profile Overview -->
            <div class="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden mb-6">

                <div class="h-32 bg-gradient-to-r from-blue-600 to-indigo-500"></div>


                <div class="px-6 pb-6">
                    <div class="flex flex-col sm:flex-row sm:items-end justify-between gap-4">

                        <div class="flex items-end gap-4 -mt-12">
                            <div class="relative">
                                <img v-if="authStore.user.profile_image" :src="authStore.user.profile_image"
                                    class="w-24 h-24 rounded-2xl object-cover border-4 border-white shadow"
                                    alt="Profile" />

                                <div v-else
                                    class="w-24 h-24 rounded-2xl bg-blue-100 border-4 border-white flex items-center justify-center text-blue-600 shadow">
                                    <UserRound :size="40" />
                                </div>
                            </div>

                            <div class="pb-1">
                                <h2 class="text-xl font-bold text-gray-900">
                                    {{ authStore.user.name }}
                                </h2>
                                <p class="text-sm text-gray-500">
                                    {{ authStore.user.role }}
                                </p>
                            </div>
                        </div>

                        <button
                            class="flex items-center justify-center gap-2 px-4 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-sm font-medium transition">
                            <Pencil :size="16" />
                            Edit Profile
                        </button>

                    </div>

                    <div class="flex flex-wrap gap-5 mt-6 text-sm text-gray-500">
                        <div class="flex items-center gap-2">
                            <Mail :size="16" />
                            {{ authStore.user.email }}
                        </div>

                        <div class="flex items-center gap-2">
                            <Phone :size="16" />
                            {{ authStore.user.phone || 'No phone number' }}
                        </div>
                    </div>
                </div>
            </div>

            <!-- Main Content -->
            <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">

                <!-- Personal Information -->
                <div class="lg:col-span-1 bg-white rounded-2xl border border-gray-100 shadow-sm p-6">

                    <div class="flex items-center gap-3 mb-6">
                        <div class="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center">
                            <UserRound :size="20" />
                        </div>

                        <div>
                            <h3 class="font-bold text-gray-900">
                                Personal Information
                            </h3>
                            <p class="text-xs text-gray-400">
                                Your basic details
                            </p>
                        </div>
                    </div>

                    <div class="space-y-5">

                        <div>
                            <p class="text-xs text-gray-400 mb-1">Full Name</p>
                            <p class="text-sm font-medium text-gray-800">
                                {{ authStore.user.name }}
                            </p>
                        </div>

                        <div>
                            <p class="text-xs text-gray-400 mb-1">Email Address</p>
                            <p class="text-sm font-medium text-gray-800 break-all">
                                {{ authStore.user.email }}
                            </p>
                        </div>

                        <div>
                            <p class="text-xs text-gray-400 mb-1">Phone Number</p>
                            <p class="text-sm font-medium text-gray-800">
                                {{ authStore.user.phone || 'Not provided' }}
                            </p>
                        </div>

                    </div>
                </div>

                <!-- Job Seeker Information -->
                <div class="lg:col-span-2 bg-white rounded-2xl border border-gray-100 shadow-sm p-6">

                    <div class="flex items-center justify-between mb-6">
                        <div class="flex items-center gap-3">
                            <div
                                class="w-10 h-10 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center">
                                <BriefcaseBusiness :size="20" />
                            </div>

                            <div>
                                <h3 class="font-bold text-gray-900">
                                    Job Seeker Information
                                </h3>
                                <p class="text-xs text-gray-400">
                                    Your professional profile
                                </p>
                            </div>
                        </div>
                    </div>

                    <div v-if="authStore.jobSeekerProfile">

                        <div class="grid grid-cols-1 sm:grid-cols-2 gap-6">

                            <div>
                                <div class="flex items-center gap-2 text-gray-400 mb-2">
                                    <GraduationCap :size="17" />
                                    <span class="text-xs">Education</span>
                                </div>
                                <p class="text-sm font-medium text-gray-800">
                                    {{ authStore.jobSeekerProfile.education || 'Not provided' }}
                                </p>
                            </div>

                            <div>
                                <div class="flex items-center gap-2 text-gray-400 mb-2">
                                    <BriefcaseBusiness :size="17" />
                                    <span class="text-xs">Experience</span>
                                </div>
                                <p class="text-sm font-medium text-gray-800">
                                    {{ authStore.jobSeekerProfile.experience || 'Not provided' }}
                                </p>
                            </div>

                            <div>
                                <div class="flex items-center gap-2 text-gray-400 mb-2">
                                    <MapPin :size="17" />
                                    <span class="text-xs">Location</span>
                                </div>
                                <p class="text-sm font-medium text-gray-800">
                                    {{ authStore.jobSeekerProfile.location || 'Not provided' }}
                                </p>
                            </div>

                            <div>
                                <div class="flex items-center gap-2 text-gray-400 mb-2">
                                    <FileText :size="17" />
                                    <span class="text-xs">Resume</span>
                                </div>
                                <p class="text-sm font-medium text-gray-800">
                                    {{ authStore.jobSeekerProfile.resume ? 'Uploaded' : 'Not uploaded' }}
                                </p>
                            </div>

                        </div>

                        <div class="mt-6 pt-5 border-t border-gray-100">
                            <p class="text-xs text-gray-400 mb-2">
                                Professional Summary
                            </p>
                            <p class="text-sm text-gray-600 leading-6">
                                {{ authStore.jobSeekerProfile.bio || 'No professional summary added yet.' }}
                            </p>
                        </div>

                    </div>

                    <!-- Empty State -->
                    <div v-else class="text-center py-12">

                        <div
                            class="w-16 h-16 bg-blue-50 text-blue-500 rounded-2xl flex items-center justify-center mx-auto mb-4">
                            <FileText :size="30" />
                        </div>

                        <h4 class="font-semibold text-gray-900">
                            Complete Your Job Seeker Profile
                        </h4>

                        <p class="text-sm text-gray-500 mt-2 max-w-sm mx-auto">
                            Add your education, experience, skills, and resume to help employers understand your
                            qualifications.
                        </p>

                        <button
                            class="mt-5 px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-sm font-medium transition">
                            Complete Profile
                        </button>

                    </div>

                </div>
            </div>

        </div>

        <div v-else class="text-center py-20">
            <h2 class="text-xl font-bold text-gray-800">
                Please log in to view your profile.
            </h2>
        </div>

    </div>
</template>
