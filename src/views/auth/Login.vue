
<template>
    <div class="min-h-screen bg-slate-50 flex items-center justify-center p-4 sm:p-6">

        <div class="w-full max-w-6xl bg-white rounded-3xl shadow-xl overflow-hidden grid grid-cols-1 lg:grid-cols-2 min-h-[650px]">

            <!-- Left Welcome Section -->
            <div class="hidden lg:flex flex-col justify-between bg-gradient-to-br from-blue-700 via-blue-600 to-indigo-700 p-12 text-white relative overflow-hidden">

                <!-- Decorative circles -->
                <div class="absolute -top-24 -right-24 w-80 h-80 rounded-full bg-white/10"></div>
                <div class="absolute -bottom-32 -left-20 w-96 h-96 rounded-full bg-white/10"></div>

                <div class="relative z-10">
                    <div class="flex items-center gap-3">
                        <div class="w-11 h-11 rounded-xl bg-white/20 flex items-center justify-center">
                            <BriefcaseBusiness :size="25" />
                        </div>
                        <span class="text-2xl font-bold tracking-tight">
                            JobFinder
                        </span>
                    </div>

                    <div class="mt-24">
                        <span class="inline-block px-4 py-2 rounded-full bg-white/15 text-sm mb-6">
                            Your career starts here
                        </span>

                        <h1 class="text-4xl xl:text-5xl font-bold leading-tight">
                            Find the job <br />
                            that fits your <br />
                            <span class="text-blue-200">future.</span>
                        </h1>

                        <p class="mt-6 text-blue-100 text-lg leading-relaxed max-w-md">
                            Discover opportunities, connect with employers,
                            and take the next step in your professional journey.
                        </p>
                    </div>
                </div>

                <div class="relative z-10">
                    <div class="flex items-center gap-3">
                        <div class="flex -space-x-3">
                            <div class="w-10 h-10 rounded-full bg-blue-200 border-2 border-blue-600 flex items-center justify-center text-blue-800 font-bold">J</div>
                            <div class="w-10 h-10 rounded-full bg-indigo-200 border-2 border-blue-600 flex items-center justify-center text-indigo-800 font-bold">F</div>
                            <div class="w-10 h-10 rounded-full bg-white border-2 border-blue-600 flex items-center justify-center text-blue-700 font-bold">+</div>
                        </div>
                        <p class="text-sm text-blue-100">
                            Start building your career today.
                        </p>
                    </div>

                    <p class="text-xs text-blue-200 mt-8">
                        © 2026 JobFinder. All rights reserved.
                    </p>
                </div>
            </div>

            <!-- Right Login Section -->
            <div class="flex flex-col justify-center px-6 py-12 sm:px-12 lg:px-14 xl:px-20">

                <!-- Mobile Logo -->
                <div class="flex lg:hidden items-center justify-center gap-2 mb-10">
                    <div class="w-10 h-10 rounded-xl bg-blue-600 text-white flex items-center justify-center">
                        <BriefcaseBusiness :size="22" />
                    </div>
                    <span class="text-2xl font-bold text-slate-900">
                        Job<span class="text-blue-600">Finder</span>
                    </span>
                </div>

                <div class="max-w-md w-full mx-auto">

                    <div class="mb-8">
                        <p class="text-sm font-semibold text-blue-600 mb-3">
                            WELCOME BACK
                        </p>

                        <h2 class="text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight">
                            Sign in to your account
                        </h2>

                        <p class="text-slate-500 mt-3">
                            Welcome back! Please enter your details.
                        </p>
                    </div>

                    <form @submit.prevent="handleLogin" class="space-y-5">

                        <!-- Email -->
                        <div>
                            <label class="block text-sm font-semibold text-slate-700 mb-2">
                                Email address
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
                                    class="w-full pl-12 pr-4 py-3.5 rounded-xl border border-slate-200 bg-slate-50 text-slate-800 placeholder:text-slate-400 outline-none transition focus:bg-white focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10"
                                />
                            </div>
                        </div>

                        <!-- Password -->
                        <div>
                            <div class="flex justify-between items-center mb-2">
                                <label class="text-sm font-semibold text-slate-700">
                                    Password
                                </label>
                            </div>

                            <div class="relative">
                                <LockKeyhole
                                    :size="19"
                                    class="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                                />

                                <input
                                    v-model="form.password"
                                    :type="showPassword ? 'text' : 'password'"
                                    placeholder="Enter your password"
                                    autocomplete="current-password"
                                    required
                                    class="w-full pl-12 pr-12 py-3.5 rounded-xl border border-slate-200 bg-slate-50 text-slate-800 placeholder:text-slate-400 outline-none transition focus:bg-white focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10"
                                />

                                <button
                                    type="button"
                                    @click="showPassword = !showPassword"
                                    class="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-blue-600 transition"
                                    :aria-label="showPassword ? 'Hide password' : 'Show password'"
                                >
                                    <EyeOff v-if="showPassword" :size="19" />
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

                        <!-- Login Button -->
                        <button
                            type="submit"
                            :disabled="loading"
                            class="w-full flex items-center justify-center gap-2 py-3.5 rounded-xl bg-blue-600 text-white font-semibold shadow-lg shadow-blue-600/20 hover:bg-blue-700 hover:shadow-blue-700/30 transition-all duration-200 disabled:opacity-60 disabled:cursor-not-allowed"
                        >
                            <LoaderCircle v-if="loading" :size="20" class="animate-spin" />
                            <span>{{ loading ? 'Signing in...' : 'Sign in' }}</span>
                            <ArrowRight v-if="!loading" :size="19" />
                        </button>

                    </form>

                    <!-- Register -->
                    <div class="mt-8 text-center">
                        <p class="text-sm text-slate-500">
                            Don't have an account?
                            <RouterLink
                                to="/register"
                                class="font-semibold text-blue-600 hover:text-blue-700 ml-1 transition"
                            >
                                Create an account
                            </RouterLink>
                        </p>
                    </div>

                    <div class="mt-12 text-center">
                        <p class="text-xs text-slate-400">
                            By continuing, you agree to our
                            <a href="#" class="text-slate-600 hover:text-blue-600">Terms of Service</a>
                            and
                            <a href="#" class="text-slate-600 hover:text-blue-600">Privacy Policy</a>.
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
    Mail,
    LockKeyhole,
    Eye,
    EyeOff,
    ArrowRight,
    LoaderCircle,
    AlertCircle
} from 'lucide-vue-next';

const authStore = useAuthStore();
const router = useRouter();

const loading = ref(false);
const errorMessage = ref('');
const showPassword = ref(false);

const form = reactive({
    email: '',
    password: '',
});

const handleLogin = async () => {
    if (loading.value) return;

    loading.value = true;
    errorMessage.value = '';

    try {
        await authStore.login(form);

        if (authStore.role === 'admin') {
            router.push('/dashboard');
        } else if (authStore.role === 'job_seeker') {
            router.push('/home');
        } else {
            await authStore.logout();
            errorMessage.value = 'You are not authorized to access this application.';
            router.push('/');
        }

    } catch (error) {
        errorMessage.value =
            error.response?.data?.message ||
            'Invalid email or password. Please try again.';
    } finally {
        loading.value = false;
    }
};
</script>
