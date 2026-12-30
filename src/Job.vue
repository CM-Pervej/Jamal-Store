<script setup lang="ts">
    import entriesData from './data/job/entries.json'
    import type { Entry } from './data/job/entries'
    import {
        findDuplicateNames,
        findDuplicateUrls
    } from './data/job/entryValidation'

    const entries = entriesData as Entry[]

    const duplicateNames = findDuplicateNames(entries)
    const duplicateUrls = findDuplicateUrls(entries)
    const hasDuplicates = duplicateNames.length > 0 || duplicateUrls.length > 0

    const jobPortals = entries.filter(entry => entry.type === 'job_portal')
    const companies = entries.filter(entry => entry.type === 'company')
</script>

<template>
    <main class="min-h-screen w-full bg-slate-50 px-3 pb-24 text-slate-900">
        <header class="sticky top-16 z-30 -mx-3 flex flex-wrap items-center gap-x-4 gap-y-1 border-b border-slate-200 bg-white px-3 py-2">
            <h1 class="text-base font-bold">Companies & Job Portals</h1>
            <p class="text-xs text-slate-600">
                {{ entries.length }} records loaded <!-- from entries.json -->
            </p>
            <p
                class="ml-auto rounded px-2 py-0.5 text-xs font-medium"
                :class="hasDuplicates ? 'bg-red-100 text-red-800' : 'bg-green-100 text-green-800'"
            >
                {{ hasDuplicates ? 'Duplicate records found' : 'No duplicates found' }}
            </p>
        </header>

        <!-- Duplicate details: only takes space when needed -->
        <section
            v-if="hasDuplicates"
            class="mt-2 max-h-40 space-y-1 overflow-y-auto rounded border border-red-300 bg-red-50 p-2 text-xs text-red-700"
        >
            <p v-for="group in duplicateNames" :key="`name-${group.value}`">
                <strong>Duplicate name:</strong> {{ group.value }}
                (found in {{ group.entries.map(entry => `ID ${entry.id}`).join(', ') }})
            </p>
            <p v-for="group in duplicateUrls" :key="`url-${group.value}`" class="break-all">
                <strong>Duplicate URL:</strong> {{ group.value }}
                (found in {{ group.entries.map(entry => `ID ${entry.id}`).join(', ') }})
            </p>
        </section>

        <section
            v-for="section in [
                { title: 'Companies', items: companies, bar: 'bg-emerald-500', hover: 'hover:border-emerald-400 hover:bg-emerald-50 focus:border-emerald-500' },
                { title: 'Job Portals', items: jobPortals, bar: 'bg-indigo-500', hover: 'hover:border-indigo-400 hover:bg-indigo-50 focus:border-indigo-500' }
            ]"
            :key="section.title"
            class="mt-3"
        >
            <h2 class="mb-1.5 flex items-center gap-2 text-sm font-semibold">
                <span class="h-4 w-1 rounded" :class="section.bar"></span>
                {{ section.title }}
                <span class="font-normal text-slate-500">{{ section.items.length }}</span>
            </h2>

            <ul class="grid grid-cols-[repeat(auto-fill,minmax(9rem,1fr))] gap-1">
                <li
                    v-for="entry in section.items"
                    :key="entry.id"
                    tabindex="0"
                    class="group relative min-w-0 rounded border border-slate-200 bg-white px-2 py-1 outline-none hover:z-20 focus-within:z-20"
                    :class="section.hover"
                >
                    <p class="flex items-baseline gap-1.5 text-xs">
                        <span class="shrink-0 tabular-nums text-slate-400">{{ entry.id }}</span>
                        <span class="truncate font-medium">{{ entry.name }}</span>
                    </p>

                    <!-- Hover or keyboard focus: full name and URL -->
                    <div class="invisible absolute left-0 top-full w-full min-w-0 rounded border border-slate-300 bg-white p-2 text-xs shadow-lg group-hover:visible group-focus-within:visible">
                        <p class="mb-1 break-words font-semibold">{{ entry.name }}</p>
                        <a
                            :href="entry.url"
                            target="_blank"
                            rel="noopener noreferrer"
                            class="block break-all text-indigo-600 hover:underline"
                        >
                            {{ entry.url }}
                        </a>
                    </div>
                </li>
            </ul>
        </section>
    </main>
</template>