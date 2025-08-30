import React from "react";
import Objetivos from "./objetivos";
//include images into your bundle
import rigoImage from "../../img/rigo-baby.jpg";

//create your first component
const Home = () => {
	return (
		<div className="color text-center dorado centrado p-3 my-4">
			<div className="d-flex">

				<h1 className="fst-italic my-3">Lista de que hacer </h1>
				<img className="img-fluid" src="https://s3.getstickerpack.com/storage/uploads/sticker-pack/hutao/sticker_9.png?6baaddef7714bd996775ff3b50fa7bee" alt="" />
			</div>
			<Objetivos />
		</div>
	);
};

export default Home;