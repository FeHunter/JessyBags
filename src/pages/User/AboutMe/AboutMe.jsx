import { useState, useEffect } from "react";
import style from "./AboutMe.module.css";
import { Footer } from "../../../components/Footer/Footer";
import { Header } from "../../../components/Header/Header";
import { SliderShow } from "../../../components/SliderShow/SliderShow";
import { loadAllImagesFromFolder, loadFromStorage, storageLoadRoutes } from "../../../assets/FBStorage/FirebaseStorageLoad";
import { DefaultPageLayout } from "../../../components/default_page_layout/DefaultPageLayout";
import { AboutContent } from "./AboutContent";
import { AboutContentReversed } from "./AboutContentReversed";

export function AboutMe() {

    const defaultImage = "./src/Images/no-image.png"

    const con_1 = {
        title: 'O que é a La Lune?',
        image: defaultImage,
        text: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Perferendis libero dolor blanditiis, neque commodi quisquam. Quidem quasi distinctio nesciunt! Porro ullam, dolores reiciendis recusandae dolore perspiciatis nihil ratione ducimus vero?'
    }

    const con_2 = {
        title: 'Sustentabilidade',
        image: defaultImage,
        text: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Perferendis libero dolor blanditiis, neque commodi quisquam. Quidem quasi distinctio nesciunt! Porro ullam, dolores reiciendis recusandae dolore perspiciatis nihil ratione ducimus vero?'
    }

    useEffect(() => {
        
    }, []);

    return (
        <DefaultPageLayout
            header={<Header />}
            container={
                <article className={style.container}>
                    <AboutContent content={con_1} />
                    <AboutContentReversed content={con_2} />
                </article>
            }
            footer={ <Footer />}
        />
    );
}
