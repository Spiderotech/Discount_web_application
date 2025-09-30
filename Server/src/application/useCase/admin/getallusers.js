

const getallusers =async (repositories) => {

    try {

        const userdata =await repositories.getusers()

        console.log(userdata);
        return { status: true,userdata};

    } catch (err) {
        return { message: 'Error all user', status: false, err };
    }
 
}

export default getallusers
