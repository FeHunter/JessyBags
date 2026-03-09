import { useEffect } from "react";
import style from "./AboutMe.module.css";
import { Footer } from "../../../components/Footer/Footer";
import { Header } from "../../../components/Header/Header";
import { DefaultPageLayout } from "../../../components/default_page_layout/DefaultPageLayout";
import { AboutContent } from "./AboutContent";

export function AboutMe() {

    const defaultImage = "./src/Images/no-image.png"

    const posts = [
        {
            title: 'O que é a La Lune?',
            image: defaultImage,
            text: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Perferendis libero dolor blanditiis, neque commodi quisquam. Quidem quasi distinctio nesciunt! Porro ullam, dolores reiciendis recusandae dolore perspiciatis nihil ratione ducimus vero?'
        },
        {
            title: 'Sustentabilidade',
            image: defaultImage,
            text: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Perferendis libero dolor blanditiis, neque commodi quisquam. Quidem quasi distinctio nesciunt! Porro ullam, dolores reiciendis recusandae dolore perspiciatis nihil ratione ducimus vero?'
        },
        {
            title: 'O que é a La Lune?',
            image: defaultImage,
            text: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Perferendis libero dolor blanditiis, neque commodi quisquam. Quidem quasi distinctio nesciunt! Porro ullam, dolores reiciendis recusandae dolore perspiciatis nihil ratione ducimus vero?'
        },
        {
            title: 'Sustentabilidade',
            image: defaultImage,
            text: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Perferendis libero dolor blanditiis, neque commodi quisquam. Quidem quasi distinctio nesciunt! Porro ullam, dolores reiciendis recusandae dolore perspiciatis nihil ratione ducimus vero?'
        }
    ]

    return (
        <DefaultPageLayout
            header={<Header />}
            container={
                <article className={style.container}>
                    {posts.length > 0 && posts.map((post, i) => {
                        const isReverse = i % 2 !== 0 && true || false
                        return <AboutContent key={`about_me_post_${i}`} content={post} reverse={isReverse} />
                    })}
                </article>
            }
            footer={ <Footer />}
        />
    );
}
