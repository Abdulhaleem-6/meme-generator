import { useEffect, useState } from 'react';

type MemeObj = {
	topText: string;
	bottomText: string;
	imageUrl: string;
};

type MemeConfig = {
	id: string;
	name: string;
	url: string;
	width: number;
	height: number;
	box_count: number;
};

export const Main = () => {
	const [meme, setMeme] = useState<MemeObj>({
		topText: 'One does not simply',
		bottomText: 'Walk into Mordor',
		imageUrl: 'http://i.imgflip.com/1bij.jpg',
	});

	function handleChange(event: React.ChangeEvent<HTMLInputElement>) {
		const { name, value } = event.target;
		setMeme((prevMeme) => ({
			...prevMeme,
			[name]: value,
		}));
	}

	const [result, setResult] = useState<MemeConfig[]>([]);

	useEffect(() => {
		fetch('https://api.imgflip.com/get_memes')
			.then((res) => res.json())
			.then((data) => setResult(data.data.memes as MemeConfig[]))
			.catch((err) => `Error fetching meme data, ${err}`);
	}, []);

	function randomMeme() {
		const randomIndex = Math.floor(Math.random() * result.length);
		const memeUrl = result[randomIndex].url;
		setMeme((prevMeme) => ({
			...prevMeme,
			imageUrl: memeUrl,
		}));
	}

	return (
		<main>
			<div className="form">
				<label>
					Top Text
					<input
						type="text"
						placeholder="One does not simply"
						name="topText"
						onChange={handleChange}
						value={meme.topText}
					/>
				</label>

				<label>
					Bottom Text
					<input
						type="text"
						placeholder="Walk into Mordor"
						name="bottomText"
						onChange={handleChange}
						value={meme.bottomText}
					/>
				</label>
				<button onClick={randomMeme}>Get a new meme image 🖼</button>
			</div>
			<div className="meme">
				<img
					src={meme.imageUrl}
					alt="meme-image"
				/>
				<span className="top">{meme.topText}</span>
				<span className="bottom">{meme.bottomText}</span>
			</div>
		</main>
	);
};
