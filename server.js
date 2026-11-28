const http = require("http");
const url = require("url");

const server = http.createServer((req, res) => {
  res.setHeader("Content-Type", "application/json; charset=utf-8");
    res.setHeader("Access-Control-Allow-Origin", "*");

      const address = url.parse(req.url, true);

        if (address.pathname === "/api/check") {
            const phone = address.query.phone || "";
                const digits = phone.replace(/\D/g, "");

                    res.end(JSON.stringify({
                          valid: digits.length >= 7 && digits.length <= 15,
                                message: "Проверка формата номера завершена"
                                    }));
                                      } else {
                                          res.end(JSON.stringify({
                                                message: "Сервер OpenScopRaxa работает"
                                                    }));
                                                      }
                                                      });

                                                      server.listen(3000, "0.0.0.0", () => {
                                                        console.log("OpenScopRaxa запущен на порту 3000");
                                                        });
                                                        