import { useNavigate, useParams } from 'react-router-dom'
import './styles.css'
import { useEffect, useState } from 'react';
import type { ProfileDTO } from '../../../../models/profile';
import * as profileService from '../../../../services/profile-service'

export default function Profile(){

    const params = useParams();
    const [profile, setProfile] = useState<ProfileDTO>();

    const navigate = useNavigate();

    useEffect(() => {
        profileService.findByName(params.profileName!).then(response => {
            setProfile(response.data)
        }).catch(() => {
            navigate("/search-page/not-found");
        })
    })

    return(
            <section className="dg-profile-content-box">
                <div className='dg-profile-card'>
                    <img src={profile?.avatar_url} alt="profile picture"/>
                    <div className='dg-profile-card-description'>
                        <h3>Informações</h3>
                        <div className='dg-profile-items'>
                            <div>Perfil: <a href={profile?.login}>{profile?.login}</a></div>
                            <div>Seguidores: <p>{profile?.followers}</p> </div>
                            <div>Localidade: <p>{profile?.location}</p> </div>
                            <div>Nome: <p>{profile?.name}</p> </div>
                        </div>
                    </div>
                </div>
            </section>
    )
}