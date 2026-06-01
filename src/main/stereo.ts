import { ipcMain } from "electron";
import fs from "fs";
import path from "path";
import https from "https";
import { exec } from "child_process";
import { promisify } from "util";

const execAsync = promisify(exec);

export function registerStereoHandlers() {
    ipcMain.handle("stereo-install", async () => {
        try {
            const appData = process.env.LOCALAPPDATA || "";
            const discordPath = path.join(appData, "Discord");
            const folders = fs.readdirSync(discordPath).filter(f => f.startsWith("app-"));
            
            if (folders.length === 0) throw new Error("Discord not found");
            
            const latestApp = folders.sort().reverse()[0];
            const voicePath = path.join(discordPath, latestApp, "modules", "discord_voice-1");
            
            if (!fs.existsSync(voicePath)) throw new Error("Voice module not found");
            
            // رابط التحميل (غير الرابط حسب ملفك)
            const url = "https://github.com/almhtrfmaks5462-lgtm/s58t/releases/download/v4.0.0/stereo.zip";
            const tempZip = path.join(process.env.TEMP || "", "stereo.zip");
            
            // تحميل الملف
            await new Promise((resolve, reject) => {
                const file = fs.createWriteStream(tempZip);
                https.get(url, (response) => {
                    if (response.statusCode !== 200) reject(new Error(`HTTP ${response.statusCode}`));
                    response.pipe(file);
                    file.on("finish", resolve);
                    file.on("error", reject);
                }).on("error", reject);
            });
            
            // فك الضغط
            await execAsync(`powershell Expand-Archive -Path "${tempZip}" -DestinationPath "${voicePath}" -Force`);
            fs.unlinkSync(tempZip);
            
            return { success: true };
        } catch (error) {
            return { success: false, error: error.message };
        }
    });
}