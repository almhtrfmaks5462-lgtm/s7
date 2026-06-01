/*
 * S7Cord - Stereo Audio Installer Plugin
 */

import { HeaderBarButton } from "@api/HeaderBar";
import { Button } from "@components/Button";
import { ModalCloseButton, ModalContent, ModalFooter, ModalHeader, ModalRoot, openModal } from "@utils/modal";
import definePlugin from "@utils/types";
import { Logger } from "@utils/Logger";

const logger = new Logger("StereoInstaller", "#FF0000");

const STEREO_URL = "https://www.mediafire.com/file/ru4w0j5bo7jvob9/stereo.zip/file";

function StereoIcon(props: any) {
    return (
        <svg xmlns="http://www.w3.org/2000/svg" width={20} height={20} viewBox="0 0 24 24" fill="currentColor" {...props}>
            <path d="M12,2C6.48,2,2,6.48,2,12s4.48,10,10,10s10-4.48,10-10S17.52,2,12,2z M12,20c-4.41,0-8-3.59-8-8s3.59-8,8-8s8,3.59,8,8 S16.41,20,12,20z M12,7c-2.76,0-5,2.24-5,5s2.24,5,5,5s5-2.24,5-5S14.76,7,12,7z M12,15c-1.66,0-3-1.34-3-3s1.34-3,3-3s3,1.34,3,3 S13.66,15,12,15z"/>
            <circle cx="12" cy="12" r="2"/>
        </svg>
    );
}

function StereoModal({ rootProps }: { rootProps: any }) {
    return (
        <ModalRoot {...rootProps} className="stereo-modal">
            <ModalHeader>
                <div style={{ display: "flex", alignItems: "center", width: "100%" }}>
                    <StereoIcon style={{ marginRight: 8, color: "#FF0000" }} />
                    <span style={{ flex: 1, color: "#FF0000", fontSize: "20px", fontWeight: "bold" }}>
                        S7Cord Stereo Audio
                    </span>
                    <ModalCloseButton onClick={rootProps.onClose} />
                </div>
            </ModalHeader>

            <ModalContent>
                <div style={{ padding: "20px", textAlign: "center" }}>
                    <div style={{ fontSize: "48px", marginBottom: "20px" }}>🎧</div>
                    <p style={{ color: "#FFFFFF", marginBottom: "20px" }}>
                        هذا المثبت سيحسن جودة الصوت في ديسكورد إلى ستيريو عالي الجودة.
                    </p>
                    
                    <div style={{ 
                        backgroundColor: "#2a2a2a", 
                        padding: "15px", 
                        borderRadius: "8px", 
                        marginBottom: "20px",
                        textAlign: "left"
                    }}>
                        <p style={{ color: "#FF0000", marginBottom: "10px" }}>📋 طريقة التثبيت:</p>
                        <p style={{ color: "#FFFFFF", fontSize: "12px" }}>
                            1. اضغط "تحميل الملف"<br/>
                            2. استخرج الملف المضغوط<br/>
                            3. انسخ المجلد إلى:<br/>
                            <code style={{ color: "#FF0000", background: "#1a1a1a", padding: "2px 5px", borderRadius: "4px", display: "inline-block", marginTop: "5px" }}>
                                %LocalAppData%\Discord\app-1.0.9239\modules\discord_voice-1
                            </code>
                        </p>
                    </div>
                    
                    <div style={{ 
                        backgroundColor: "#1a2a1a", 
                        padding: "10px", 
                        borderRadius: "8px", 
                        marginBottom: "10px"
                    }}>
                        <p style={{ color: "#00FF00", fontSize: "12px" }}>
                            ✅ اضغط الزر لفتح رابط التحميل
                        </p>
                    </div>
                </div>
            </ModalContent>

            <ModalFooter>
                <Button variant="secondary" onClick={rootProps.onClose}>إلغاء</Button>
                <Button 
                    variant="primary" 
                    onClick={() => {
                        window.open(STEREO_URL);
                        logger.info("Opening stereo download link...");
                    }}
                    style={{ backgroundColor: "#FF0000", borderColor: "#FF0000" }}
                >
                    📥 تحميل الملف
                </Button>
            </ModalFooter>
        </ModalRoot>
    );
}

function StereoButton() {
    return (
        <HeaderBarButton
            icon={StereoIcon}
            tooltip="S7Cord Stereo Audio - تحسين جودة الصوت"
            onClick={() => openModal(props => <StereoModal rootProps={props} />)}
        />
    );
}

export default definePlugin({
    name: "StereoAudioInstaller",
    description: "يثبت ملفات الستيريو لتحسين جودة الصوت",
    authors: [{ name: "S7Cord", id: 0n }],
    headerBarButton: { icon: StereoIcon, render: StereoButton },
    start() {
        logger.info("StereoAudioInstaller started - Click the 🎧 icon");
    },
    stop() {
        logger.info("StereoAudioInstaller stopped");
    },
});