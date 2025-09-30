'use client'

import { useState } from 'react'
import { Dialog, DialogPanel, Disclosure, DisclosureButton, DisclosurePanel, Popover, PopoverButton, PopoverGroup, PopoverPanel, Menu, MenuButton, MenuItems, MenuItem, Transition } from '@headlessui/react'
import { FiChevronDown, FiMenu, FiX, FiPhone, FiPlayCircle } from 'react-icons/fi'
import { BsPersonCircle, BsBarChart, BsCursor, BsShieldLock, BsPuzzle, BsArrowRepeat } from 'react-icons/bs'
import { useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { logout } from '../../../Redux/reducer/AdminSlice';

type RootState = {
  admin: {
    value: {
      id: string | null;
      email: string | null;
      access_token: string;
      refresh_token: string;
    };
  };
};


const products = [
  { name: 'Analytics', description: 'Get a better understanding of your traffic', href: '#', icon: BsBarChart },
  { name: 'Engagement', description: 'Speak directly to your customers', href: '#', icon: BsCursor },
  { name: 'Security', description: 'Your customers’ data will be safe and secure', href: '#', icon: BsShieldLock },
  { name: 'Integrations', description: 'Connect with third-party tools', href: '#', icon: BsPuzzle },
  { name: 'Automations', description: 'Build strategic funnels that will convert', href: '#', icon: BsArrowRepeat },
]
const callsToAction = [
  { name: 'Watch demo', href: '#', icon: FiPlayCircle },
  { name: 'Contact sales', href: '#', icon: FiPhone },
]

const Header = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const admindata = useSelector((state: RootState) => state.admin.value);


  const handleLogout = () => {
    dispatch(logout());
    navigate('/admin')


  };

  return (
    <header className="bg-white shadow-md">
      <nav aria-label="Global" className="mx-auto flex max-w-7xl items-center justify-between p-6 lg:px-8">
        <div className="flex lg:flex-1">
          <a href="/admin/dashboard" className="text-xl font-bold text-gray-900">
            Admin
          </a>
        </div>
        <div className="flex lg:hidden">
          <button
            type="button"
            onClick={() => setMobileMenuOpen(true)}
            className="-m-2.5 inline-flex items-center justify-center rounded-md p-2.5 text-gray-700"
          >
            <span className="sr-only">Open main menu</span>
            <FiMenu className="h-6 w-6" />
          </button>
        </div>

        {/* Added avatar with dropdown */}
        <div className="hidden lg:flex lg:flex-1 lg:justify-end">
          <Menu as="div" className="relative inline-block text-left">
            <MenuButton className="inline-flex items-center justify-center w-full rounded-full focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500">
              <BsPersonCircle className="h-8 w-8 text-gray-700" />
            </MenuButton>
            <Transition
              as="fragment"
              enter="transition ease-out duration-100"
              enterFrom="transform opacity-0 scale-95"
              enterTo="transform opacity-100 scale-100"
              leave="transition ease-in duration-75"
              leaveFrom="transform opacity-100 scale-100"
              leaveTo="transform opacity-0 scale-95"
            >
              <MenuItems className="absolute right-0 mt-2  origin-top-right bg-white divide-y divide-gray-100 rounded-md shadow-lg ring-1 ring-black ring-opacity-5 focus:outline-none">
                <div className="py-1">
                  <MenuItem>
                    {({ active }) => (
                      <a
                        href="#"
                        className={`block px-4 py-2 text-sm ${active ? 'bg-gray-100 text-gray-900' : 'text-gray-700'
                          }`}
                      >
                        {admindata.email}
                      </a>
                    )}
                  </MenuItem>
                  <MenuItem>
                    {({ active }) => (
                      <a
                        href="#"
                        className={`block px-4 py-2 text-sm ${active ? 'bg-gray-100 text-gray-900' : 'text-gray-700'
                          }`}
                        onClick={handleLogout}
                      >
                        Logout
                      </a>
                    )}
                  </MenuItem>
                </div>
              </MenuItems>
            </Transition>
          </Menu>
        </div>
      </nav>

      <Dialog open={mobileMenuOpen} onClose={setMobileMenuOpen} className="lg:hidden">
        <div className="fixed inset-0 z-10" />
        <DialogPanel className="fixed inset-y-0 right-0 z-10 w-full overflow-y-auto bg-white px-6 py-6 sm:max-w-sm sm:ring-1 sm:ring-gray-900/10">
          <div className="flex items-center justify-between">
            <a href="#" className="-m-1.5 p-1.5">
              <span className="sr-only">Admin</span>
              <span className="text-xl font-bold">Admin</span>
            </a>
            <button
              type="button"
              onClick={() => setMobileMenuOpen(false)}
              className="-m-2.5 rounded-md p-2.5 text-gray-700"
            >
              <span className="sr-only">Close menu</span>
              <FiX className="h-6 w-6" />
            </button>
          </div>
          <div className="mt-6 flow-root">
            <div className="-my-6 divide-y divide-gray-500/10">
              <div className="space-y-2 py-6">
                <Disclosure as="div" className="-mx-3">
                  <DisclosureButton className="group flex w-full items-center justify-between rounded-lg py-2 pl-3 pr-3.5 text-base font-semibold leading-7 text-gray-900 hover:bg-gray-50">
                    Product
                    <FiChevronDown className="h-5 w-5 flex-none group-data-[open]:rotate-180" />
                  </DisclosureButton>
                  <DisclosurePanel className="mt-2 space-y-2">
                    {[...products, ...callsToAction].map((item) => (
                      <DisclosureButton
                        key={item.name}
                        as="a"
                        href={item.href}
                        className="block rounded-lg py-2 pl-6 pr-3 text-sm font-semibold leading-7 text-gray-900 hover:bg-gray-50"
                      >
                        {item.name}
                      </DisclosureButton>
                    ))}
                  </DisclosurePanel>
                </Disclosure>
                <a
                  href="#"
                  className="-mx-3 block rounded-lg px-3 py-2 text-base font-semibold leading-7 text-gray-900 hover:bg-gray-50"
                >
                  Features
                </a>
                <a
                  href="#"
                  className="-mx-3 block rounded-lg px-3 py-2 text-base font-semibold leading-7 text-gray-900 hover:bg-gray-50"
                >
                  Marketplace
                </a>
                <a
                  href="#"
                  className="-mx-3 block rounded-lg px-3 py-2 text-base font-semibold leading-7 text-gray-900 hover:bg-gray-50"
                >
                  Company
                </a>
              </div>
              <div className="py-6">
                {/* Added avatar with dropdown */}
                <div className="flex items-center gap-4">
                  <BsPersonCircle className="h-8 w-8 text-gray-700" />
                  <div className="text-sm font-semibold leading-7 text-gray-900">
                    John Doe
                    <a href="#" className="block text-sm text-gray-700 hover:bg-gray-50">
                      Logout
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </DialogPanel>
      </Dialog>
    </header>
  )
}
export default Header;
