import { useEffect, useState } from "react";
import { Header } from "../../../components/Header/Header";
import style from "./HomePage.module.css";
import { Footer } from "../../../components/Footer/Footer";
import PagesRoutes from "../../../assets/PagesRoutes";
import { useNavigate } from "react-router-dom";
import { Loading } from "../../../assets/Loading";
import { DefaultPageLayout } from "../../../components/default_page_layout/DefaultPageLayout";

export function HomePage() {
    
    const navigate = useNavigate();

    return (
        <DefaultPageLayout
            header={<Header />}
            container={
                <section className={style.homePage}>
                    <p>Home page</p>
                </section>
            }
            footer={<Footer/>}
        />
    );
}
