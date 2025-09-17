import Image from "next/image";
import Link from "next/link";
import { getLastPost } from "@/lib/api";
import PostList from "@/components/PostList"

 

export default async function Home() {
  const posts =  await getLastPost();
  return (
    <>
    <div className="main-heding">
    <h1>Selamat Datang Di NextJS News</h1>
    <p className="subtitle">Lorem ipsum dolor sit, amet consectetur adipisicing elit. Corporis nesciunt reiciendis, magni sequi nemo dolore pariatur repellendus nisi iusto molestias.</p>
   </div>
       <PostList posts={posts}/>
    </>
   
  );
}
