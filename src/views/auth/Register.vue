
<template>
    <div class="min-h-screen bg-slate-50 flex items-center justify-center p-4 sm:p-6">

        <div class="w-full max-w-6xl bg-white rounded-3xl shadow-xl overflow-hidden grid grid-cols-1 lg:grid-cols-2">

            <!-- Left Welcome Section -->
            <div class="hidden lg:flex flex-col justify-between bg-gradient-to-br from-blue-700 via-blue-600 to-indigo-700 p-12 text-white relative overflow-hidden">

                <!-- Decorative Circles -->
                <div class="absolute -top-24 -right-24 w-80 h-80 rounded-full bg-white/10"></div>
                <div class="absolute -bottom-32 -left-20 w-96 h-96 rounded-full bg-white/10"></div>

                <div class="relative z-10">

                    <!-- Logo -->
                    <div class="flex items-center gap-3">
                        <div class="w-11 h-11 rounded-xl bg-white/20 flex items-center justify-center">
                            <BriefcaseBusiness :size="25" />
                        </div>

                        <span class="text-2xl font-bold tracking-tight">
                            JobFinder
                        </span>
                    </div>

                    <!-- Welcome Content -->
                    <div class="mt-24">

                        <span class="inline-block px-4 py-2 rounded-full bg-white/15 text-sm mb-6">
                            Start your journey
                        </span>

                        <h1 class="text-4xl xl:text-5xl font-bold leading-tight">
                            Your next <br />
                            opportunity <br />
                            <span class="text-blue-200">starts here.</span>
                        </h1>

                        <p class="mt-6 text-blue-100 text-lg leading-relaxed max-w-md">
                            Create your account and explore exciting career opportunities.
                            Connect with employers and discover jobs that match your skills.
                        </p>

                    </div>
                </div>

                <!-- Bottom Content -->
                <div class="relative z-10">

                    <div class="space-y-5">

                        <div class="flex items-center gap-3">
                            <div class="w-10 h-10 rounded-xl bg-white/15 flex items-center justify-center">
                                <Search :size="20" />
                            </div>
                            <div>
                                <p class="font-semibold">Discover opportunities</p>
                                <p class="text-sm text-blue-200">Explore jobs that match your goals.</p>
                            </div>
                        </div>

                        <div class="flex items-center gap-3">
                            <div class="w-10 h-10 rounded-xl bg-white/15 flex items-center justify-center">
                                <Users :size="20" />
                            </div>
                            <div>
                                <p class="font-semibold">Connect with employers</p>
                                <p class="text-sm text-blue-200">Build meaningful career connections.</p>
                            </div>
                        </div>

                        <div class="flex items-center gap-3">
                            <div class="w-10 h-10 rounded-xl bg-white/15 flex items-center justify-center">
                                <TrendingUp :size="20" />
                            </div>
                            <div>
                                <p class="font-semibold">Grow your career</p>
                                <p class="text-sm text-blue-200">Take the next step toward success.</p>
                            </div>
                        </div>

                    </div>

                    <p class="text-xs text-blue-200 mt-10">
                        © 2026 JobFinder. All rights reserved.
                    </p>

                </div>
            </div>

            <!-- Right Registration Section -->
            <div class="flex flex-col justify-center px-6 py-10 sm:px-12 lg:px-14 xl:px-20">

                <div class="max-w-md w-full mx-auto">

                    <!-- Mobile Logo -->
                    <div class="flex lg:hidden items-center justify-center gap-2 mb-8">

                        <div class="w-10 h-10 rounded-xl bg-blue-600 text-white flex items-center justify-center">
                            <BriefcaseBusiness :size="22" />
                        </div>

                        <span class="text-2xl font-bold text-slate-900">
                            Job<span class="text-blue-600">Finder</span>
                        </span>

                    </div>

                    <!-- Heading -->
                    <div class="mb-7">

                        <p class="text-sm font-semibold text-blue-600 mb-3">
                            CREATE YOUR ACCOUNT
                        </p>

                        <h2 class="text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight">
                            Get started today
                        </h2>

                        <p class="text-slate-500 mt-3">
                            Join JobFinder and find your dream job.
                        </p>

                    </div>

                    <!-- Registration Form -->
                    <form @submit.prevent="handleRegister" class="space-y-4">

                        <!-- Full Name -->
                        <div>
                            <label class="block text-sm font-semibold text-slate-700 mb-2">
                                Full Name
                            </label>

                            <div class="relative">
                                <User
                                    :size="19"
                                    class="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                                />

                                <input
                                    v-model.trim="form.name"
                                    type="text"
                                    placeholder="Enter your full name"
                                    autocomplete="name"
                                    required
                                    class="w-full pl-12 pr-4 py-3 rounded-xl border border-slate-200 bg-slate-50 text-slate-800 placeholder:text-slate-400 outline-none transition focus:bg-white focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10"
                                />
                            </div>
                        </div>

                        <!-- Email -->
                        <div>
                            <label class="block text-sm font-semibold text-slate-700 mb-2">
                                Email Address
                            </label>

                            <div class="relative">
                                <Mail
                                    :size="19"
                                    class="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                                />

                                <input
                                    v-model.trim="form.email"
                                    type="email"
                                    placeholder="you@example.com"
                                    autocomplete="email"
                                    required
                                    class="w-full pl-12 pr-4 py-3 rounded-xl border border-slate-200 bg-slate-50 text-slate-800 placeholder:text-slate-400 outline-none transition focus:bg-white focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10"
                                />
                            </div>
                        </div>

                        <!-- Phone -->
                        <div>
                            <label class="block text-sm font-semibold text-slate-700 mb-2">
                                Phone Number
                            </label>

                            <div class="relative">
                                <Phone
                                    :size="19"
                                    class="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                                />

                                <input
                                    v-model.trim="form.phone"
                                    type="tel"
                                    placeholder="Enter your phone number"
                                    autocomplete="tel"
                                    class="w-full pl-12 pr-4 py-3 rounded-xl border border-slate-200 bg-slate-50 text-slate-800 placeholder:text-slate-400 outline-none transition focus:bg-white focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10"
                                />
                            </div>
                        </div>

                        <!-- Password -->
                        <div>
                            <label class="block text-sm font-semibold text-slate-700 mb-2">
                                Password
                            </label>

                            <div class="relative">
                                <LockKeyhole
                                    :size="19"
                                    class="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                                />

                                <input
                                    v-model="form.password"
                                    :type="showPassword ? 'text' : 'password'"
                                    placeholder="Create a password"
                                    autocomplete="new-password"
                                    minlength="8"
                                    required
                                    class="w-full pl-12 pr-12 py-3 rounded-xl border border-slate-200 bg-slate-50 text-slate-800 placeholder:text-slate-400 outline-none transition focus:bg-white focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10"
                                />

                                <button
                                    type="button"
                                    @click="showPassword = !showPassword"
                                    class="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-blue-600"
                                    :aria-label="showPassword ? 'Hide password' : 'Show password'"
                                >
                                    <EyeOff v-if="showPassword" :size="19" />
                                    <Eye v-else :size="19" />
                                </button>
                            </div>

                            <p class="text-xs text-slate-400 mt-2">
                                Password must contain at least 8 characters.
                            </p>
                        </div>

                        <!-- Confirm Password -->
                        <div>
                            <label class="block text-sm font-semibold text-slate-700 mb-2">
                                Confirm Password
                            </label>

                            <div class="relative">
                                <ShieldCheck
                                    :size="19"
                                    class="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                                />

                                <input
                                    v-model="form.password_confirmation"
                                    :type="showConfirmPassword ? 'text' : 'password'"
                                    placeholder="Confirm your password"
                                    autocomplete="new-password"
                                    required
                                    class="w-full pl-12 pr-12 py-3 rounded-xl border border-slate-200 bg-slate-50 text-slate-800 placeholder:text-slate-400 outline-none transition focus:bg-white focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10"
                                />

                                <button
                                    type="button"
                                    @click="showConfirmPassword = !showConfirmPassword"
                                    class="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-blue-600"
                                    :aria-label="showConfirmPassword ? 'Hide password' : 'Show password'"
                                >
                                    <EyeOff v-if="showConfirmPassword" :size="19" />
                                    <Eye v-else :size="19" />
                                </button>
                            </div>
                        </div>

                        <!-- Error Message -->
                        <div
                            v-if="errorMessage"
                            class="flex items-start gap-2 p-3 rounded-xl bg-red-50 border border-red-100 text-red-600 text-sm"
                            role="alert"
                        >
                            <AlertCircle :size="18" class="shrink-0 mt-0.5" />
                            <p>{{ errorMessage }}</p>
                        </div>

                        <!-- Register Button -->
                        <button
                            type="submit"
                            :disabled="loading"
                            class="w-full flex items-center justify-center gap-2 py-3.5 rounded-xl bg-blue-600 text-white font-semibold shadow-lg shadow-blue-600/20 hover:bg-blue-700 hover:shadow-blue-700/30 transition-all duration-200 disabled:opacity-60 disabled:cursor-not-allowed"
                        >
                            <LoaderCircle
                                v-if="loading"
                                :size="20"
                                class="animate-spin"
                            />

                            <span>
                                {{ loading ? 'Creating Account...' : 'Create Account' }}
                            </span>

                            <ArrowRight v-if="!loading" :size="19" />
                        </button>

                    </form>

                    <!-- Login Link -->
                    <div class="mt-7 text-center">

                        <p class="text-sm text-slate-500">
                            Already have an account?

                            <RouterLink
                                to="/login"
                                class="font-semibold text-blue-600 hover:text-blue-700 ml-1 transition"
                            >
                                Sign in
                            </RouterLink>
                        </p>

                    </div>

                    <!-- Footer -->
                    <div class="mt-8 text-center">
                        <p class="text-xs text-slate-400">
                            By creating an account, you agree to our
                            <a href="#" class="text-slate-600 hover:text-blue-600">
                                Terms of Service
                            </a>
                            and
                            <a href="#" class="text-slate-600 hover:text-blue-600">
                                Privacy Policy
                            </a>.
                        </p>
                    </div>

                </div>
            </div>

        </div>
    </div>
</template>

<script setup>
import { reactive, ref } from 'vue';
import { useRouter } from 'vue-router';
import { useAuthStore } from '../../stores/auth';

import {
    BriefcaseBusiness,
    User,
    Mail,
    Phone,
    LockKeyhole,
    ShieldCheck,
    Eye,
    EyeOff,
    ArrowRight,
    LoaderCircle,
    AlertCircle,
    Search,
    Users,
    TrendingUp
} from 'lucide-vue-next';

const authStore = useAuthStore();
const router = useRouter();

const loading = ref(false);
const errorMessage = ref('');

const showPassword = ref(false);
const showConfirmPassword = ref(false);

const form = reactive({
    name: '',
    email: '',
    phone: '',
    password: '',
    password_confirmation: '',
});

const handleRegister = async () => {

    if (loading.value) return;

    errorMessage.value = '';

    if (form.password !== form.password_confirmation) {
        errorMessage.value = 'Passwords do not match.';
        return;
    }

    loading.value = true;

    try {
        await authStore.register(form);

        router.push('/home');

    } catch (error) {

        const errors = error.response?.data?.errors;

        errorMessage.value =
            errors?.email?.[0] ||
            errors?.name?.[0] ||
            errors?.phone?.[0] ||
            errors?.password?.[0] ||
            error.response?.data?.message ||
            error.message ||
            'Registration failed. Please try again.';

    } finally {
        loading.value = false;
    }
};
</script>
