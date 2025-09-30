

const getsingleuser =async (Id,repositories) => {

    try {

        const userdata =await repositories.getsingleusers(Id)

        console.log(userdata);
        return { status: true,userdata};

    } catch (err) {
        return { message: 'Error all user', status: false, err };
    }
 
}

export default getsingleuser
