<template>
    <div class="resize-container-2 min-h-screen flex relative lg:static bg-surface-50 dark:bg-surface-950">
        <aside
            id="app-sidebar-colored"
            class="w-[280px] bg-surface-0 dark:bg-surface-900 h-screen hidden lg:block shrink-0 absolute lg:static left-0 top-0 z-10 select-none border-r border-surface-200 dark:border-surface-800"
        >
            <div class="flex flex-col h-full">
                <div class="p-4 border-b border-surface-200 dark:border-surface-800">
                    <a class="flex items-center gap-3">
                        <span class="h-9 w-9 rounded-lg bg-surface-900 dark:bg-surface-100 text-surface-0 dark:text-surface-900 inline-flex items-center justify-center font-semibold">ZT</span>
                        <div>
                            <p class="text-sm font-semibold text-surface-900 dark:text-surface-0 leading-tight">ZenTrail</p>
                            <p class="text-xs text-surface-500 dark:text-surface-400">Starter Dashboard</p>
                        </div>
                    </a>
                </div>

                <div class="overflow-y-auto flex-1 p-3">
                    <ul class="list-none m-0 flex flex-col gap-4">
                        <li v-for="section in sidebarSections" :key="section.title">
                            <p class="px-2 pb-2 text-xs font-semibold uppercase tracking-wide text-surface-400 dark:text-surface-500">{{ section.title }}</p>
                            <ul class="list-none m-0 flex flex-col gap-1">
                                <li v-for="item in section.items" :key="item.label">
                                    <a class="group flex items-center gap-3 rounded-lg px-3 py-2.5 transition-colors duration-150" :class="sidebarItemClass(item)">
                                        <i :class="[item.icon, 'text-base! leading-none!', sidebarIconClass(item)]" />
                                        <span class="text-sm font-medium">{{ item.label }}</span>
                                        <Badge v-if="item.badge" :value="item.badge" severity="secondary" class="ml-auto h-5! min-w-5! text-[10px]! font-bold! leading-tight! rounded-xl!" />
                                    </a>
                                </li>
                            </ul>
                        </li>
                    </ul>
                </div>

                <div class="p-3">
                    <ul class="list-none p-2 mb-2 hidden animate-duration-150 overflow-hidden border border-surface-200 dark:border-surface-700 rounded-xl bg-surface-0 dark:bg-surface-950 shadow-sm">
                        <li v-for="action in profileActions" :key="action.label">
                            <a class="flex items-center cursor-pointer px-3 py-2.5 gap-2 rounded-lg transition-colors duration-150" :class="profileActionClass(action)">
                                <i :class="[action.icon, 'text-base! leading-none!']" />
                                <span class="font-medium text-base leading-tight">{{ action.label }}</span>
                            </a>
                        </li>
                    </ul>
                    <a
                        v-styleclass="{
                            selector: '@prev',
                            enterFromClass: 'hidden',
                            enterActiveClass: 'animate-slidedown',
                            leaveToClass: 'hidden',
                            leaveActiveClass: 'animate-slideup'
                        }"
                        class="flex items-center cursor-pointer px-3 py-2.5 gap-3 rounded-xl border border-surface-200 dark:border-surface-700 bg-surface-100 dark:bg-surface-800"
                    >
                        <img :src="user.avatar" class="w-8 h-8 rounded-full cursor-pointer" />
                        <div class="min-w-0">
                            <p class="text-sm font-semibold leading-tight text-surface-900 dark:text-surface-0 truncate">{{ user.name }}</p>
                            <p class="text-xs leading-tight text-surface-500 dark:text-surface-400 truncate">{{ user.email }}</p>
                        </div>
                        <i class="pi pi-angle-up text-base! leading-none! text-surface-500 dark:text-surface-300 ml-auto" />
                    </a>
                </div>
            </div>
        </aside>

        <main class="min-h-screen flex flex-col relative flex-auto">
            <div class="flex justify-between items-center py-4 px-6 lg:px-8 bg-surface-0 dark:bg-surface-900 border-b border-surface-200 dark:border-surface-700 relative lg:static">
                <div class="flex items-center gap-3">
                    <a
                        v-styleclass="{
                            selector: '#app-sidebar-colored',
                            enterFromClass: 'hidden',
                            enterActiveClass: 'animate-fadeinleft',
                            leaveToClass: 'hidden',
                            leaveActiveClass: 'animate-fadeoutleft',
                            hideOnOutsideClick: true,
                            resizeSelector: '.resize-container-2',
                            hideOnResize: true
                        }"
                        class="cursor-pointer block lg:hidden text-surface-700 dark:text-surface-100"
                    >
                        <i class="pi pi-bars text-xl!" />
                    </a>
                    <div>
                        <p class="text-sm text-surface-500 dark:text-surface-400">Front only, donnees fictives</p>
                        <h1 class="text-lg lg:text-xl font-semibold text-surface-900 dark:text-surface-0">Dashboard overview</h1>
                    </div>
                </div>
                <div class="flex items-center gap-5">
                    <i class="pi pi-bell text-lg! leading-none! text-surface-500 dark:text-surface-400 cursor-pointer" />
                    <img :src="user.avatar" class="w-8 h-8 rounded-full cursor-pointer" />
                </div>
            </div>

            <div class="p-6 lg:p-8 flex flex-col flex-auto gap-6">
                <section class="border border-surface-200 dark:border-surface-700 rounded-2xl bg-surface-0 dark:bg-surface-900 p-5">
                    <div class="flex flex-wrap items-center justify-between gap-3">
                        <div>
                            <p class="text-sm text-surface-500 dark:text-surface-400">{{ todayLabel }}</p>
                            <h2 class="text-xl lg:text-2xl font-semibold text-surface-900 dark:text-surface-0">Bonjour {{ user.name }}, voici tes chiffres</h2>
                        </div>
                        <div class="flex items-center gap-2 rounded-xl border border-surface-200 dark:border-surface-700 p-1">
                            <button
                                v-for="option in windowOptions"
                                :key="option.value"
                                type="button"
                                @click="selectedWindow = option.value"
                                class="px-3 py-1.5 text-sm rounded-lg transition-colors duration-150"
                                :class="selectedWindow === option.value ? 'bg-primary text-primary-contrast' : 'text-surface-600 dark:text-surface-300 hover:bg-surface-100 dark:hover:bg-surface-800'"
                            >
                                {{ option.label }}
                            </button>
                        </div>
                    </div>

                    <div class="mt-5 grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
                        <article v-for="card in kpiCards" :key="card.title" class="rounded-xl border border-surface-200 dark:border-surface-700 bg-surface-50 dark:bg-surface-800 p-4">
                            <div class="flex items-center justify-between gap-2">
                                <span class="text-sm font-medium text-surface-600 dark:text-surface-300">{{ card.title }}</span>
                                <span class="h-9 w-9 rounded-lg bg-primary/15 text-primary inline-flex items-center justify-center">
                                    <i :class="card.icon" />
                                </span>
                            </div>
                            <p class="mt-4 text-2xl font-semibold text-surface-900 dark:text-surface-0">{{ card.value }}</p>
                            <p class="mt-2 text-sm font-medium" :class="trendClass(card.trend)">{{ card.delta }} vs mois precedent</p>
                        </article>
                    </div>
                </section>

                <section class="grid grid-cols-1 xl:grid-cols-3 gap-6">
                    <article class="xl:col-span-2 rounded-2xl border border-surface-200 dark:border-surface-700 bg-surface-0 dark:bg-surface-900 p-5">
                        <div class="flex items-center justify-between gap-4">
                            <div>
                                <h3 class="text-lg font-semibold text-surface-900 dark:text-surface-0">Performance commerciale</h3>
                                <p class="text-sm text-surface-500 dark:text-surface-400">Donnees mock pour la maquette</p>
                            </div>
                            <Badge value="Mock data" severity="secondary" />
                        </div>

                        <div class="mt-5 chart-grid rounded-xl bg-surface-50 dark:bg-surface-800 h-64 p-4">
                            <div class="h-full flex items-end gap-3">
                                <div v-for="point in chartData" :key="point.label" class="flex-1 h-full min-w-0 flex flex-col justify-end items-center gap-2">
                                    <div class="w-full max-w-10 rounded-t-lg bg-primary/80 hover:bg-primary transition-colors duration-150" :style="{ height: barHeight(point.value) }" />
                                    <span class="text-xs font-medium text-surface-700 dark:text-surface-200">{{ point.label }}</span>
                                    <span class="text-[11px] text-surface-500 dark:text-surface-400">{{ formatEuro(point.sales) }}</span>
                                </div>
                            </div>
                        </div>
                    </article>

                    <article class="rounded-2xl border border-surface-200 dark:border-surface-700 bg-surface-0 dark:bg-surface-900 p-5">
                        <h3 class="text-lg font-semibold text-surface-900 dark:text-surface-0">Pipeline ventes</h3>
                        <p class="text-sm text-surface-500 dark:text-surface-400">Etat actuel des opportunites</p>

                        <div class="mt-5 flex items-center gap-4">
                            <div class="progress-ring" :style="ringStyle">
                                <span class="progress-ring-value">{{ conversionRate }}%</span>
                            </div>
                            <div>
                                <p class="text-sm text-surface-500 dark:text-surface-400">Conversion globale</p>
                                <p class="text-xl font-semibold text-surface-900 dark:text-surface-0">{{ totalDeals }} deals</p>
                            </div>
                        </div>

                        <ul class="mt-6 flex flex-col gap-4">
                            <li v-for="stage in pipelineStages" :key="stage.label">
                                <div class="flex items-center justify-between text-sm">
                                    <span class="text-surface-700 dark:text-surface-200">{{ stage.label }}</span>
                                    <span class="font-semibold text-surface-900 dark:text-surface-0">{{ stage.count }}</span>
                                </div>
                                <div class="mt-2 h-2 rounded-full bg-surface-200 dark:bg-surface-700 overflow-hidden">
                                    <div class="h-full rounded-full" :class="stage.color" :style="{ width: stage.progress + '%' }" />
                                </div>
                            </li>
                        </ul>
                    </article>
                </section>

                <section class="grid grid-cols-1 xl:grid-cols-3 gap-6 flex-auto">
                    <article class="xl:col-span-2 rounded-2xl border border-surface-200 dark:border-surface-700 bg-surface-0 dark:bg-surface-900 p-5">
                        <div class="flex items-center justify-between gap-4">
                            <h3 class="text-lg font-semibold text-surface-900 dark:text-surface-0">Transactions recentes</h3>
                            <a class="text-sm text-primary font-medium cursor-pointer">Voir tout</a>
                        </div>

                        <div class="mt-4 overflow-x-auto">
                            <table class="w-full min-w-[700px] text-sm">
                                <thead>
                                    <tr class="text-left text-surface-500 dark:text-surface-400 border-b border-surface-200 dark:border-surface-700">
                                        <th class="py-3 font-medium">ID</th>
                                        <th class="py-3 font-medium">Client</th>
                                        <th class="py-3 font-medium">Produit</th>
                                        <th class="py-3 font-medium">Montant</th>
                                        <th class="py-3 font-medium">Date</th>
                                        <th class="py-3 font-medium">Statut</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <tr v-for="item in transactions" :key="item.id" class="border-b border-surface-100 dark:border-surface-800">
                                        <td class="py-3 font-medium text-surface-900 dark:text-surface-0">{{ item.id }}</td>
                                        <td class="py-3 text-surface-700 dark:text-surface-200">{{ item.client }}</td>
                                        <td class="py-3 text-surface-600 dark:text-surface-300">{{ item.product }}</td>
                                        <td class="py-3 text-surface-900 dark:text-surface-0">{{ item.amount }}</td>
                                        <td class="py-3 text-surface-600 dark:text-surface-300">{{ item.date }}</td>
                                        <td class="py-3">
                                            <span class="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold" :class="statusClass(item.status)">
                                                {{ item.status }}
                                            </span>
                                        </td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                    </article>

                    <article class="rounded-2xl border border-surface-200 dark:border-surface-700 bg-surface-0 dark:bg-surface-900 p-5">
                        <h3 class="text-lg font-semibold text-surface-900 dark:text-surface-0">Activite equipe</h3>
                        <p class="text-sm text-surface-500 dark:text-surface-400">Timeline des 24 dernieres heures</p>

                        <ul class="mt-5 flex flex-col gap-4">
                            <li v-for="event in activityFeed" :key="event.title + event.time" class="flex gap-3">
                                <span class="h-9 w-9 rounded-full inline-flex items-center justify-center" :class="event.badgeClass">
                                    <i :class="event.icon" />
                                </span>
                                <div class="min-w-0">
                                    <p class="text-sm font-medium text-surface-900 dark:text-surface-0">{{ event.title }}</p>
                                    <p class="text-xs text-surface-500 dark:text-surface-400 truncate">{{ event.description }}</p>
                                    <p class="text-xs text-surface-400 dark:text-surface-500 mt-1">{{ event.time }}</p>
                                </div>
                            </li>
                        </ul>
                    </article>
                </section>
            </div>
        </main>
    </div>
</template>

<script setup>
import { computed, ref } from 'vue';
import Badge from 'primevue/badge';

const user = {
    name: 'Amy Elsner',
    email: 'amy.elsner@zentrail.app',
    avatar: 'https://fqjltiegiezfetthbags.supabase.co/storage/v1/render/image/public/block.images/blocks/avatars/avatar-amyels.png'
};

const sidebarSections = [
    {
        title: 'Platform',
        items: [
            { label: 'Dashboard', icon: 'pi pi-home', active: true },
            { label: 'Analytics', icon: 'pi pi-chart-bar' },
            { label: 'Orders', icon: 'pi pi-shopping-bag', badge: '12' },
            { label: 'Customers', icon: 'pi pi-users' }
        ]
    },
    {
        title: 'Workspace',
        items: [
            { label: 'Projects', icon: 'pi pi-folder' },
            { label: 'Calendar', icon: 'pi pi-calendar' },
            { label: 'Messages', icon: 'pi pi-inbox', badge: '3' },
            { label: 'Reports', icon: 'pi pi-file', badge: '4' }
        ]
    }
];

const profileActions = [
    { label: 'Settings', icon: 'pi pi-cog' },
    { label: 'Log out', icon: 'pi pi-sign-out', danger: true }
];

const todayLabel = new Intl.DateTimeFormat('fr-FR', { dateStyle: 'full' }).format(new Date());
const eurFormatter = new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 });

const windowOptions = [
    { label: '7J', value: '7d' },
    { label: '30J', value: '30d' },
    { label: '90J', value: '90d' }
];
const selectedWindow = ref('7d');

const kpiCards = [
    { title: 'Revenu mensuel', value: 'EUR 84 250', delta: '+12.8%', trend: 'up', icon: 'pi pi-wallet' },
    { title: 'Nouveaux clients', value: '1 284', delta: '+8.1%', trend: 'up', icon: 'pi pi-users' },
    { title: 'Tickets ouverts', value: '37', delta: '-5.4%', trend: 'down', icon: 'pi pi-inbox' },
    { title: 'Taux de conversion', value: '68%', delta: '+2.3%', trend: 'up', icon: 'pi pi-chart-line' }
];

const chartSeriesByWindow = {
    '7d': [
        { label: 'Lun', value: 32, sales: 5300 },
        { label: 'Mar', value: 40, sales: 6800 },
        { label: 'Mer', value: 29, sales: 4700 },
        { label: 'Jeu', value: 48, sales: 8600 },
        { label: 'Ven', value: 56, sales: 10200 },
        { label: 'Sam', value: 37, sales: 6100 },
        { label: 'Dim', value: 42, sales: 7300 }
    ],
    '30d': [
        { label: 'S1', value: 180, sales: 26400 },
        { label: 'S2', value: 210, sales: 31200 },
        { label: 'S3', value: 196, sales: 28700 },
        { label: 'S4', value: 238, sales: 35400 }
    ],
    '90d': [
        { label: 'Jan', value: 710, sales: 104000 },
        { label: 'Fev', value: 770, sales: 118500 },
        { label: 'Mar', value: 825, sales: 129700 }
    ]
};

const chartData = computed(() => chartSeriesByWindow[selectedWindow.value]);
const maxBarValue = computed(() => Math.max(...chartData.value.map((point) => point.value), 1));

const pipelineStages = [
    { label: 'Leads entrants', count: 240, progress: 100, color: 'bg-cyan-500' },
    { label: 'Qualification', count: 162, progress: 67, color: 'bg-indigo-500' },
    { label: 'Proposition', count: 94, progress: 39, color: 'bg-violet-500' },
    { label: 'Cloture', count: 58, progress: 24, color: 'bg-emerald-500' }
];

const conversionRate = 68;
const totalDeals = pipelineStages[pipelineStages.length - 1].count;

const transactions = [
    { id: '#INV-1042', client: 'Asteria SAS', product: 'Plan Pro', amount: 'EUR 1 250', date: '24 Mar 2026', status: 'Paye' },
    { id: '#INV-1041', client: 'Nexa Studio', product: 'Plan Team', amount: 'EUR 890', date: '24 Mar 2026', status: 'En attente' },
    { id: '#INV-1039', client: 'Delta Retail', product: 'Setup initial', amount: 'EUR 2 400', date: '23 Mar 2026', status: 'Paye' },
    { id: '#INV-1038', client: 'Orion Tech', product: 'Support annuel', amount: 'EUR 1 780', date: '22 Mar 2026', status: 'Paye' },
    { id: '#INV-1037', client: 'Vertex Labs', product: 'Migration', amount: 'EUR 640', date: '22 Mar 2026', status: 'Echec' }
];

const activityFeed = [
    {
        title: 'Nouveau contrat signe',
        description: 'ZenCorp - pack annuel EUR 8 400',
        time: 'Il y a 12 min',
        icon: 'pi pi-check text-emerald-600',
        badgeClass: 'bg-emerald-100'
    },
    {
        title: 'Campagne email lancee',
        description: 'Audience: clients inactifs 30 jours',
        time: 'Il y a 45 min',
        icon: 'pi pi-send text-cyan-600',
        badgeClass: 'bg-cyan-100'
    },
    {
        title: 'Alerte facturation',
        description: '3 paiements en retard detectes',
        time: 'Il y a 2 h',
        icon: 'pi pi-exclamation-circle text-orange-600',
        badgeClass: 'bg-orange-100'
    },
    {
        title: 'Nouveau membre equipe',
        description: 'Lea Martin a rejoint le projet Atlas',
        time: 'Il y a 5 h',
        icon: 'pi pi-user-plus text-violet-600',
        badgeClass: 'bg-violet-100'
    }
];

const ringStyle = computed(() => {
    const angle = Math.round((conversionRate / 100) * 360);
    return {
        background: `conic-gradient(#10b981 ${angle}deg, #e2e8f0 ${angle}deg 360deg)`
    };
});

function formatEuro(amount) {
    return eurFormatter.format(amount);
}

function barHeight(value) {
    return `${Math.max((value / maxBarValue.value) * 100, 8)}%`;
}

function trendClass(trend) {
    return trend === 'up' ? 'text-emerald-600 dark:text-emerald-400' : 'text-rose-600 dark:text-rose-400';
}

function statusClass(status) {
    if (status === 'Paye') {
        return 'bg-emerald-100 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300';
    }

    if (status === 'En attente') {
        return 'bg-amber-100 text-amber-700 dark:bg-amber-500/15 dark:text-amber-300';
    }

    return 'bg-rose-100 text-rose-700 dark:bg-rose-500/15 dark:text-rose-300';
}

function sidebarItemClass(item) {
    if (item.active) {
        return 'bg-surface-900 text-surface-0 dark:bg-surface-50 dark:text-surface-900 shadow-sm';
    }

    return 'text-surface-700 dark:text-surface-200 hover:bg-surface-100 dark:hover:bg-surface-800';
}

function sidebarIconClass(item) {
    if (item.active) {
        return 'text-surface-0 dark:text-surface-900';
    }

    return 'text-surface-500 dark:text-surface-400';
}

function profileActionClass(action) {
    if (action.danger) {
        return 'text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-500/10';
    }

    return 'text-surface-700 dark:text-surface-200 hover:bg-surface-100 dark:hover:bg-surface-800';
}
</script>

<style scoped>
.chart-grid {
    background-image: linear-gradient(to top, rgba(148, 163, 184, 0.18) 1px, transparent 1px);
    background-size: 100% 25%;
}

.progress-ring {
    position: relative;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 96px;
    height: 96px;
    border-radius: 9999px;
}

.progress-ring::after {
    content: '';
    position: absolute;
    inset: 10px;
    border-radius: 9999px;
    background: var(--p-surface-0);
}

:deep(.app-dark) .progress-ring::after,
:deep(.dark) .progress-ring::after {
    background: var(--p-surface-900);
}

.progress-ring-value {
    position: relative;
    z-index: 1;
    font-weight: 700;
    color: var(--p-surface-900);
}

:deep(.app-dark) .progress-ring-value,
:deep(.dark) .progress-ring-value {
    color: var(--p-surface-0);
}
</style>
