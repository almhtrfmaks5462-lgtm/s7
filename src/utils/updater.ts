/*
 * S7Cord, a Discord client mod
 * Copyright (c) 2026 S7Cord Team
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

import { Logger } from "./Logger";
import { IpcRes } from "./types";

export const UpdateLogger = /* #__PURE__ */ new Logger("Updater", "white");
export let isOutdated = false;
export const isNewer = false;
export let updateError: any;
export let changes: Record<"hash" | "author" | "message", string>[] = [];

async function Unwrap<T>(p: Promise<IpcRes<T>>): Promise<T> {
    const res = await p;
    if (res.ok) return res.value as T;
    updateError = res.error;
    throw res.error;
}

/**
 * تعطيل التحديثات - دائماً ترجع false
 */
export async function checkForUpdates(): Promise<boolean> {
    // ✅ تم تعطيل التحديثات التلقائية
    UpdateLogger.info("التحديثات التلقائية معطلة في S7Cord");
    changes = [];
    isOutdated = false;
    return false;
}

/**
 * تعطيل التحديث - لا تفعل شيئاً
 */
export async function update(): Promise<boolean> {
    // ✅ تم تعطيل التحديثات
    UpdateLogger.info("التحديث معطل في S7Cord");
    return true;
}

/**
 * تعطيل إعادة البناء
 */
export async function rebuild(): Promise<boolean> {
    // ✅ تم تعطيل إعادة البناء
    UpdateLogger.info("إعادة البناء معطلة في S7Cord");
    return true;
}

export const getRepo = () => Unwrap(VencordNative.updater.getRepo());

/**
 * تعطيل التحديثات تماماً - لا تظهر أي رسالة
 */
export async function maybePromptToUpdate(confirmMessage: string, checkForDev = false) {
    // ✅ تم تعطيل التحديثات تماماً
    UpdateLogger.info("S7Cord: التحديثات معطلة، لن يتم التحقق من إصدارات جديدة");
    return;
}