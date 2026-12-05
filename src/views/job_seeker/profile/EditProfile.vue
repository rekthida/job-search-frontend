
<script setup>
import { reactive, ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
import { updateProfileAPI } from '@/services/auth'
import {
    ArrowLeft,
    UserRound,
    Save,
    LoaderCircle,
    CheckCircle,
    AlertCircle
} from 'lucide-vue-next'

const router = useRouter()
const authStore = useAuthStore()

const loading = ref(false)
const successMessage = ref('')
const errorMessage = ref('')
const validationErrors = ref({})

const form = reactive({
    name: '',
    phone: '',
    address: '',
    date_of_birth: '',
    gender: '',
    bio: '',
    education: '',
    experience_years: ''
})

// Load existing profile data
const loadProfile = () => {
    const user = authStore.user
    const profile = authStore.jobSeekerProfile || {}

    if (!user) return

    form.name = user.name || ''
    form.phone = user.phone || ''
    form.address = profile.address || ''
    form.date_of_birth = profile.date_of_birth
        ? profile.date_of_birth.substring(0, 10)
        : ''
    form.gender = profile.gender || ''
    form.bio = profile.bio || ''
    form.education = profile.education || ''
    form.experience_years = profile.experience_years ?? ''
}

onMounted(async () => {
    if (!authStore.user) {
        await authStore.fetchMe()
    }

    loadProfile()
})

// Submit updated profile
const updateProfile = async () => {
    loading.value = true
    successMessage.value = ''
    errorMessage.value = ''
    validationErrors.value = {}

    try {
        const payload = {
            ...form,
            experience_years: form.experience_years === ''
                ? null
                : Number(form.experience_years)
        }

        const response = await updateProfileAPI(payload)

        const updatedUser = response.data.user

        // Update Pinia
        authStore.user = updatedUser

        // Update localStorage
        localStorage.setItem('user', JSON.stringify(updatedUser))

        successMessage.value = response.message

        // Return to profile page
        setTimeout(() => {
            router.push('/profile')
        }, 1200)

    } catch (error) {
        if (error.response?.status === 422) {
            validationErrors.value =
                error.response.data.errors || {}
            errorMessage.value = 'Please check your information.'
        } else {
            errorMessage.value =
                error.response?.data?.message ||
                'Failed to update profile.'
        }
    } finally {
        loading.value = false
    }
}
</script>

<template>
    <div class="min-h-screen bg-gray-50 px-4 py-8 sm:px-6">

        <div class="max-w-3xl mx-auto">

            <!-- Back Button -->
            <button
                @click="router.back()"
                class="flex items-center gap-2 text-sm text-gray-500 hover:text-blue-600 mb-6 transition"
            >
                <ArrowLeft :size="18" />
                Back to Profile
            </button>

            <form
                @submit.prevent="updateProfile"
                class="bg-white rounded-2xl border border-gray-100 shadow-sm"
            >

                <!-- Personal Information -->
                <div class="p-6 sm:p-8">

                    <div class="flex items-center gap-3 mb-6">
                        <div class="w-10 h-10 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center">
                            <UserRound :size="20" />
                        </div>

                        <div>
                            <h2 class="font-bold text-gray-900">
                                Personal Information
                            </h2>
                            <p class="text-xs text-gray-400">
                                Your basic information
                            </p>
                        </div>
                    </div>

                    <div class="grid grid-cols-1 sm:grid-cols-2 gap-5">

                        <!-- Name -->
                        <div class="sm:col-span-2">
                            <label class="block text-sm font-medium text-gray-700 mb-2">
                                Full Name
                            </label>

                            <input
                                v-model="form.name"
                                type="text"
                                placeholder="Enter your full name"
                                class="w-full px-4 py-3 border border-gray-200 rounded-xl outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                            />

                            <p v-if="validationErrors.name" class="text-red-500 text-xs mt-1">
                                {{ validationErrors.name[0] }}
                            </p>
                        </div>

                        <!-- Phone -->
                        <div>
                            <label class="block text-sm font-medium text-gray-700 mb-2">
                                Phone Number
                            </label>

                            <input
                                v-model="form.phone"
                                type="text"
                                placeholder="Enter phone number"
                                class="w-full px-4 py-3 border border-gray-200 rounded-xl outline-none focus:border-blue-500"
                            />

                            <p v-if="validationErrors.phone" class="text-red-500 text-xs mt-1">
                                {{ validationErrors.phone[0] }}
                            </p>
                        </div>

                        <!-- Address -->
                        <div>
                            <label class="block text-sm font-medium text-gray-700 mb-2">
                                Address
                            </label>

                            <input
                                v-model="form.address"
                                type="text"
                                placeholder="Enter your address"
                                class="w-full px-4 py-3 border border-gray-200 rounded-xl outline-none focus:border-blue-500"
                            />

                            <p v-if="validationErrors.address" class="text-red-500 text-xs mt-1">
                                {{ validationErrors.address[0] }}
                            </p>
                        </div>

                        <!-- Date of Birth -->
                        <div>
                            <label class="block text-sm font-medium text-gray-700 mb-2">
                                Date of Birth
                            </label>

                            <input
                                v-model="form.date_of_birth"
                                type="date"
                                class="w-full px-4 py-3 border border-gray-200 rounded-xl outline-none focus:border-blue-500"
                            />
                        </div>

                        <!-- Gender -->
                        <div>
                            <label class="block text-sm font-medium text-gray-700 mb-2">
                                Gender
                            </label>

                            <select
                                v-model="form.gender"
                                class="w-full px-4 py-3 border border-gray-200 rounded-xl outline-none focus:border-blue-500 bg-white"
                            >
                                <option value="">Select gender</option>
                                <option value="male">Male</option>
                                <option value="female">Female</option>
                                <option value="other">Other</option>
                            </select>
                        </div>

                    </div>
                </div>

                <div class="border-t border-gray-100"></div>

                <!-- Job Seeker Information -->
                <div class="p-6 sm:p-8" v-if="authStore.role === 'job_seeker'">

                    <div class="mb-6">
                        <h2 class="font-bold text-gray-900">
                            Professional Information
                        </h2>
                        <p class="text-xs text-gray-400 mt-1">
                            Tell employers about your background.
                        </p>
                    </div>

                    <div class="space-y-5">

                        <!-- Education -->
                        <div>
                            <label class="block text-sm font-medium text-gray-700 mb-2">
                                Education
                            </label>

                            <input
                                v-model="form.education"
                                type="text"
                                placeholder="e.g. Bachelor's Degree in Computer Science"
                                class="w-full px-4 py-3 border border-gray-200 rounded-xl outline-none focus:border-blue-500"
                            />
                        </div>

                        <!-- Experience -->
                        <div>
                            <label class="block text-sm font-medium text-gray-700 mb-2">
                                Years of Experience
                            </label>

                            <input
                                v-model="form.experience_years"
                                type="number"
                                min="0"
                                placeholder="e.g. 2"
                                class="w-full px-4 py-3 border border-gray-200 rounded-xl outline-none focus:border-blue-500"
                            />
                        </div>

                        <!-- Bio -->
                        <div>
                            <label class="block text-sm font-medium text-gray-700 mb-2">
                                Professional Summary
                            </label>

                            <textarea
                                v-model="form.bio"
                                rows="5"
                                placeholder="Write something about your skills, experience and career goals..."
                                class="w-full px-4 py-3 border border-gray-200 rounded-xl outline-none focus:border-blue-500 resize-none"
                            ></textarea>
                        </div>

                    </div>
                </div>

                <!-- Messages -->
                <div class="px-6 sm:px-8">

                    <div
                        v-if="successMessage"
                        class="flex items-center gap-2 p-3 rounded-xl bg-green-50 text-green-700 text-sm"
                    >
                        <CheckCircle :size="18" />
                        {{ successMessage }}
                    </div>

                    <div
                        v-if="errorMessage"
                        class="flex items-center gap-2 p-3 rounded-xl bg-red-50 text-red-600 text-sm"
                    >
                        <AlertCircle :size="18" />
                        {{ errorMessage }}
                    </div>

                </div>

                <!-- Footer Buttons -->
                <div class="p-6 sm:px-8 border-t border-gray-100 mt-6 flex flex-col-reverse sm:flex-row justify-end gap-3">

                    <button
                        type="button"
                        @click="router.push('/profile')"
                        class="px-5 py-3 rounded-xl border border-gray-200 text-gray-600 hover:bg-gray-50 text-sm font-medium transition"
                    >
                        Cancel
                    </button>

                    <button
                        type="submit"
                        :disabled="loading"
                        class="px-6 py-3 rounded-xl bg-blue-600 hover:bg-blue-700 disabled:opacity-60 text-white text-sm font-semibold flex items-center justify-center gap-2 transition"
                    >
                        <LoaderCircle
                            v-if="loading"
                            :size="17"
                            class="animate-spin"
                        />

                        <Save v-else :size="17" />

                        {{ loading ? 'Saving...' : 'Save Changes' }}
                    </button>

                </div>

            </form>
        </div>
    </div>
</template>
