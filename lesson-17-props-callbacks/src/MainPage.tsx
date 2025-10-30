import {Header} from "./components/Header.tsx";
import {SidebarMenu} from "./components/SidebarMenu.tsx";
import {PageTitle} from "./components/PageTitle.tsx";
import {TracksList} from "./components/TracksList.tsx";
import {TrackDetail} from "./components/TrackDetail.tsx";
import {Footer} from "./components/Footer.tsx";

export function MainPage() {

    return <div>
        <Header/>
        <SidebarMenu/>
        <PageTitle/>
        <div style={{display: 'flex'}}>
            <TracksList/>
            <TrackDetail/>
        </div>
        <Footer/>
    </div>
}