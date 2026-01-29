export class MediaService {
    static async requestPermissions() {
        console.log("[MediaService] Web permissions granted automatically.");
        return true;
    }

    static async pickImage() {
        console.log("[MediaService] Web: Simulating image pick.");
        // In a real web app we'd use <input type="file">, but for this preview we mock
        const url = prompt("Enter an image URL for preview (or leave empty for default):");
        return url || 'https://i.pravatar.cc/300';
    }

    static async takePhoto() {
        console.log("[MediaService] Web: Simulating camera.");
        const url = prompt("Enter an image URL for camera preview:");
        return url || 'https://images.unsplash.com/photo-1579952363873-27f3bde9be2e';
    }
}
