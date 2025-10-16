import React from 'react';

function footerPrincipal() {
    return (
        <div className='row mt-5 bg-secondary' >
        <div className='col-lg-4 pt-2 text-white' style={{ textAlign: 'left' }}>
            <p>Av. Las Industrias</p>
            <p>Av. Departamental</p>
            <p>Av. Concha y toro</p>
            
        </div>
        <div className='col-lg-4 pt-2'>
        <a className='btn btn-danger' href='https://wa.me/+56916841/?text=Oe'><i class="fa-brands fa-whatsapp"></i> Contactanos por wasa</a>
        </div>
    </div>
    );
}
export default footerPrincipal;