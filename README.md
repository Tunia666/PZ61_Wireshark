# ПЗ 61. Анализ сетевого трафика в Wireshark

## Подготовка
Нужны Wireshark с Npcap (на Windows) и Node.js 20+.
Если Wireshark не видит трафик localhost, проверьте наличие Npcap Loopback Adapter.
Не перехватывайте чужой трафик и не собирайте пароли/токены.

## Вариант А: собственный захват
1. Откройте Wireshark, выберите интерфейс захвата loopback.
2. Начните захват и задайте отображающий фильтр tcp.port == 30561.
3. В одном терминале: npm start
4. Во втором: npm run traffic
5. Остановите захват, найдите GET /api/hello, ответ 200, GET /api/missing, ответ 404.
6. Сохраните свой файл захвата при возможности...

## Вариант Б: готовый учебный дамп
Если захват loopback недоступен, откройте sample_traffic.pcap.
Это СИНТЕТИЧЕСКИЙ учебный дамп с документальными IP-адресами.
В нём есть TCP-handshake, GET/200, GET/404 и один DNS-запрос UDP.
Для анализа HTTP на нестандартном порту при необходимости:
Analyze → Decode As → HTTP.

## Полезные фильтры
tcp.port == 30561
http
http.response.code == 404
tcp.flags.syn == 1 && tcp.flags.ack == 0
udp.port == 53

