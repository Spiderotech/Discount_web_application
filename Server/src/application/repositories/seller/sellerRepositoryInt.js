

const sellerRepositoryInt = (repository) => {
    const sellerExist=(username)=>repository.sellerExist(username);
    const createseller=(data)=>repository.createseller(data);
    const getsellers=()=>repository.getsellers()
    const adminExist=(email,password)=>repository.adminExist(email,password);
    const sellerProducts=(Id)=>repository.sellerProducts(Id)
    const sellerProfile=(Id)=>repository.sellerProfile(Id)
    


  return {
    sellerExist,
    createseller,
    getsellers,
    adminExist,
    sellerProducts,
    sellerProfile

  }
}

export default sellerRepositoryInt
