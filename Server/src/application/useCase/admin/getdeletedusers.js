

const getdeletedusers =async (repositories) => {

    try {

        const userdata =await repositories.getdeleteduser()

        console.log(userdata);
        return { status: true,userdata};

    } catch (err) {
        return { message: 'Error all user', status: false, err };
    }
 
}

export default getdeletedusers
