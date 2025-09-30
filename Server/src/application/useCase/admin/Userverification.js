import admin from "../../../firebase/index.js";

const Userverification = async(Id, repositories) => {
    try {
        const verification = await repositories.verifyUseraccount(Id);

        console.log(verification, "datassss");
        console.log(verification.fcmtoken, "uuu");

        // Ensure fcmtoken exists and has the correct name
        if (verification.fcmtoken) {
            const message = {
                notification: {
                    title: 'Verification',
                    body: 'Your Account is verified...'
                },
                token: verification.fcmtoken  // Make sure this matches
            };

            // Send FCM message
            await admin.messaging().send(message);
            console.log('Test message sent successfully!');
        }

        return { status: true };

    } catch (error) {
        console.error('Error in sending notification:', error);
        return { message: 'Error sending user notification', status: false };
    }
};

export default Userverification;
