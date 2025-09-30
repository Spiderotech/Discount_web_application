

const adminRepositoryInt = (repository) => {
    const adminExist=(email,password)=>repository.adminExist(email,password);
    const createproduct=(data)=>repository.createproduct(data);
    const getsellers=()=>repository.getsellers()
    const getproducts=()=>repository.getproducts()
    const getusers=()=>repository.getusers()
    const getsingleusers=(Id)=>repository.getsingleusers(Id)
    const getdeleteduser=()=>repository.getdeleteduser()
    const verifyUseraccount=(Id)=>repository.verifyUseraccount(Id)
    const verificationWarning=(Id)=>repository.verificationWarning(Id)


  return {
    adminExist,
    createproduct,
    getsellers,
    getproducts,
    getusers,
    getsingleusers,
    getdeleteduser,
    verifyUseraccount,
    verificationWarning

  }
}

export default adminRepositoryInt
