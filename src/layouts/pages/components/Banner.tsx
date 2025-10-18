import React from "react";
import "./Banner.css";
import { Link } from "react-router-dom";

function Banner() {
	return (
		<div className='container-fluid pt-5 pb-4 text-dark d-flex justify-content-center align-items-center'>
			<div>
				<h3
					data-text='A room without books is like a body without a soul.'
					className='banner-text display-5 fw-bold'
				>
					Đọc sách chính là hộ chiếu cho vô số cuộc phiêu lưu
				</h3>
				<p className=''>Trịnh Hải Nam</p>
				<Link to={"/search"}>
					<button className='btn btn-primary btn-lg text-white float-end'>
						Khám phá ngay
					</button>
				</Link>
			</div>
		</div>
	);
}

export default Banner;
