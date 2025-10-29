export default function AppSidebar({ isOpen, onClose }) {
  if (!isOpen) return null;

  return (
    <>
      <div className="fixed inset-0 bg-black/50 z-40" onClick={onClose} />
      <aside
        id="main-sidebar"
        className="fixed flex flex-col w-45 h-full right-0 top-0 p-4 z-50 bg-white transition-all duration-500"
      >
        <div className="relative w-full h-8">
          <svg
            id="sidebar-toggle"
            className="absolute top-0 right-0"
            width="11"
            height="11"
            viewBox="0 0 11 11"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            onClick={onClose}
          >
            <path
              d="M9.705 0.20502C9.9784 -0.06834 10.4219 -0.06834 10.6953 0.20502C10.9686 0.47839 10.9686 0.92189 10.6953 1.19526L6.4404 5.45014L10.6953 9.70504L10.7851 9.81534C10.9642 10.087 10.9343 10.4561 10.6953 10.6952C10.4562 10.9343 10.087 10.9642 9.8154 10.7851L9.705 10.6952L5.45015 6.44034L1.19526 10.6952C0.921898 10.9686 0.478397 10.9686 0.205027 10.6952C-0.0683425 10.4219 -0.0683425 9.97834 0.205027 9.70504L4.45991 5.45014L0.205027 1.19526L0.115188 1.08491C-0.0639124 0.81324 -0.0340525 0.4441 0.205027 0.20502C0.444107 -0.03405 0.813247 -0.0639199 1.08491 0.11518L1.19526 0.20502L5.45015 4.45991L9.705 0.20502Z"
              fill="black"
            />
          </svg>
        </div>
        <nav className="relative">
          <ul                
            id="sidebar-items"
            className="flex flex-col items-start gap-6 font-medium text-xs"
          >
            {['Men', 'Women', 'Kids', 'Jordan', 'Sale'].map(item => (
              <li key={item} className="sidebar-item" onClick={onClose}>
                <a href="#" className="hover:border-b-2 border-black">{item}</a>
              </li>
            ))}
          </ul>
        </nav>
      </aside>
    </>
  );
}
