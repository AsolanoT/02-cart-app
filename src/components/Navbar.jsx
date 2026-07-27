import { NavLink } from 'react-router-dom'
import { FaShoppingCart, FaHome, FaBox, FaUser } from 'react-icons/fa'

export const Navbar = () => {
    return (
        <>
            <nav className="navbar navbar-expand-lg" style={{
                background: 'linear-gradient(135deg, #101E5F 0%, #541A3E 100%)',
                boxShadow: '0 4px 20px rgba(0,0,0,0.2)',
                padding: '12px 0'
            }}>
                <div className="container-fluid">
                    <a className="navbar-brand" href="#" style={{
                        color: 'white',
                        fontSize: '1.8rem',
                        fontWeight: 'bold',
                        textShadow: '2px 2px 4px rgba(0,0,0,0.3)',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '10px'
                    }}>
                        <FaBox style={{ fontSize: '2rem' }} />
                        CartApp
                    </a>
                    
                    <div className="collapse navbar-collapse" id="navbarNav">
                        <ul className="navbar-nav ms-auto align-items-lg-center" style={{ gap: '5px' }}>
                            
                            <li className="nav-item">
                                <NavLink 
                                    className={'nav-link'} 
                                    to="/"
                                    style={({ isActive }) => ({
                                        color: 'white',
                                        padding: '10px 20px',
                                        borderRadius: '50px',
                                        transition: 'all 0.3s ease',
                                        backgroundColor: isActive ? 'rgba(255,255,255,0.2)' : 'transparent',
                                        backdropFilter: isActive ? 'blur(10px)' : 'none',
                                        display: 'flex',
                                        alignItems: 'center',
                                        gap: '8px',
                                        fontWeight: '500'
                                    })}
                                >
                                    <FaHome /> Home
                                </NavLink>
                            </li>

                            <li className="nav-item">
                                <NavLink 
                                    className={'nav-link'} 
                                    to="/catalog"
                                    style={({ isActive }) => ({
                                        color: 'white',
                                        padding: '10px 20px',
                                        borderRadius: '50px',
                                        transition: 'all 0.3s ease',
                                        backgroundColor: isActive ? 'rgba(255,255,255,0.2)' : 'transparent',
                                        backdropFilter: isActive ? 'blur(10px)' : 'none',
                                        display: 'flex',
                                        alignItems: 'center',
                                        gap: '8px',
                                        fontWeight: '500'
                                    })}
                                >
                                    <FaBox /> Catalogo
                                </NavLink>
                            </li>

                            <li className="nav-item">
                                <NavLink 
                                    className={'nav-link'} 
                                    to="/cart"
                                    style={({ isActive }) => ({
                                        color: 'white',
                                        padding: '10px 20px',
                                        borderRadius: '50px',
                                        transition: 'all 0.3s ease',
                                        backgroundColor: isActive ? 'rgba(255,255,255,0.2)' : 'transparent',
                                        backdropFilter: isActive ? 'blur(10px)' : 'none',
                                        display: 'flex',
                                        alignItems: 'center',
                                        gap: '8px',
                                        fontWeight: '500',
                                        position: 'relative'
                                    })}
                                >
                                    <FaShoppingCart /> Cart
                                    
                                </NavLink>
                            </li>

                            
                        </ul>
                    </div>
                </div>
            </nav>

            {/* Estilos adicionales para el navbar */}
            <style>{`
                .navbar-toggler:focus {
                    box-shadow: none;
                }

                .nav-link:hover {
                    transform: translateY(-2px);
                    box-shadow: 0 4px 15px rgba(255,255,255,0.2);
                }

                /* Animación de onda en el borde inferior */
                .nav-link::after {
                    content: '';
                    position: absolute;
                    bottom: 0;
                    left: 50%;
                    width: 0;
                    height: 2px;
                    background: white;
                    transition: all 0.3s ease;
                    transform: translateX(-50%);
                }

                .nav-link:hover::after {
                    width: 60%;
                }

                .nav-link {
                    position: relative;
                }
            `}</style>
        </>
    )
}