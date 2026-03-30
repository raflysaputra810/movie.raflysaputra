$(document).ready(function () {

    $('#button-search').on('click', function () {
        searchMovie();
    });

    $('#search-input').on('keyup', function (e) {
        if (e.keyCode === 13) {
            searchMovie();
        }
    });


    function searchMovie() {

        $('#movie-list').html('');

        $.ajax({
            url: 'https://www.omdbapi.com/',
            type: 'get',
            dataType: 'json',

            data: {
                'apikey': '66b61652',
                's': $('#search-input').val()
            },

            success: function (result) {

                if (result.Response == "True") {

                    let movies = result.Search;

                    $.each(movies, function (i, data) {

                        $('#movie-list').append(`

                        <div class="col-md-4">
                            <div class="card mb-3">

                                <img src="${data.Poster}" class="card-img-top">

                                <div class="card-body">

                                    <h5 class="card-title">${data.Title}</h5>

                                    <h6 class="card-subtitle mb-2 text-muted">
                                        ${data.Year}
                                    </h6>

                                    <a href="#"
                                        class="btn btn-primary see-detail"
                                        data-bs-toggle="modal"
                                        data-bs-target="#movie-detail"
                                        data-id="${data.imdbID}">

                                        See Detail

                                    </a>

                                </div>
                            </div>
                        </div>

                        `);

                    });

                } else {

                    $('#movie-list').html(
                        '<h3 class="text-center">Movie Not Found</h3>'
                    );

                }

            }

        });

    }


    $(document).on('click', '.see-detail', function () {

        $.ajax({

            url: 'https://www.omdbapi.com/',
            type: 'get',
            dataType: 'json',

            data: {
                'apikey': '66b61652',
                'i': $(this).data('id')
            },

            success: function (movie) {

                $('#movie-detail-body').html(`

                <div class="container-fluid">

                    <div class="row">

                        <div class="col-md-4">
                            <img src="${movie.Poster}" class="img-fluid">
                        </div>

                        <div class="col-md-8">

                            <ul class="list-group">

                                <li class="list-group-item">
                                    <h4>${movie.Title}</h4>
                                </li>

                                <li class="list-group-item">
                                    Release : ${movie.Released}
                                </li>

                                <li class="list-group-item">
                                    Genre : ${movie.Genre}
                                </li>

                                <li class="list-group-item">
                                    Director : ${movie.Director}
                                </li>

                                <li class="list-group-item">
                                    Actors : ${movie.Actors}
                                </li>

                                <li class="list-group-item">
                                    Plot : ${movie.Plot}
                                </li>

                            </ul>

                        </div>

                    </div>

                </div>

                `);

            }

        });

    });

});
