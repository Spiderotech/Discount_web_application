

const Updatenotification = async(Id,notificationSettings,repositories) => {

    try {
        console.log(notificationSettings,Id,"pokk");
        

        const deleteuser =await repositories.updateNotifications(Id,notificationSettings)

        console.log(deleteuser,"data");
       
        return { status: true }

    } catch {
        return { message: 'Error update notification', status: false };

    }
  
}

export default Updatenotification
