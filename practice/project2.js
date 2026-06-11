const score = JSON.parse(localStorage.getItem('score'));
    if (score === null) {
        score = {
            win: 0,
            tie: 0,
            lose: 0
        }
    }
    localStorage.getItem('score');
    document.querySelector('.para2').innerHTML = `\n wins: ${score.win},\n loses=${score.lose},\n ties=${score.tie}`






    let computer = Math.random();
    let computerPlay = '';
    let result2 = '';

    if (computer >= 0 && computer < (1 / 3)) {
        computerPlay = 'Rock';
    }

    else if (computer >= (1 / 3) && computer < (2 / 3)) {
        computerPlay = 'Paper';
    }

    else { computerPlay = 'Scissors'; }

    function result(computerPlay, userPlay) {
        if (computerPlay === 'Rock') {
            if (userPlay === 'Rock') {
                result2 = 'its a tie';
                score.tie += 1;


            }

            else if (userPlay === 'Scissors') {
                result2 = 'U lose';
                score.lose += 1;
            }

            else {
                result2 = 'u win';
                score.win += 1;
            }
        }

        else if (computerPlay === 'Paper') {
            if (userPlay === 'Paper') {
                result2 = 'its a tie';
                score.tie += 1;
            }

            else if (userPlay === 'Rock') {
                result2 = 'U lose';
                score.lose += 1;
            }

            else {
                result2 = 'u win';
                score.win += 1;
            }


        }

        else {
            if (userPlay === 'Scissors') {
                result2 = 'its a tie';
                score.tie += 1;
            }

            else if (userPlay === 'Paper') {
                result2 = 'U lose';
                score.lose += 1;
            }

            else {
                result2 = 'u win';
                score.win += 1;
            }
        }
        localStorage.setItem('score', JSON.stringify(score));
        document.queryselector('.para3').innerHTML = `${result(computerPlay, userPlay)}`;
        document.querySelector('.para4').innerHTML = `You chose ${userPlay}, Computer chose ${computerPlay}`;
        document.querySelector('.para2').innerHTML = `\n wins: ${score.win},\n loses=${score.lose} ties=${score.tie}`;
        return result2;
    }