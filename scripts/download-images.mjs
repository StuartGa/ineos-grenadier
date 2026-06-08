import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const outputDir = path.join(__dirname, "../public/images");

const assets = {
  "logo.png":
    "https://lh3.googleusercontent.com/aida-public/AB6AXuDyYl53gb0fxhdlrAWyZXWNz7yJnHpU8tN1Un1EcdTSiR3bjdoVgtNoMlDSo6k_Z9DLiUHoHBRkTtuED5muk9_S8V9mzNARhN4K2J_VzjoylxbiFd2lqsxycsLf4VLxxuyoVlknsZ8zaYT2YOwkVFIHIIhEFBBTxi52iVM2MYN2v8YB6j3W48eu3R9h4JmTvMNDQyiZbYI0IcxT0QAPBZt3jIyUb7PF8hnn1pBKBHL-vtId2u3ZM0CImMOLh2jJDiWblY3xh7y_YoU",
  "hero.jpg":
    "https://lh3.googleusercontent.com/aida-public/AB6AXuB7-jwz2_ZZN8GGGDedcAi_b543-Ef7gRKX1wBR_F8H-_aLD8nTBO688S1DQq-ylsCKXBGxwiBel9TSw0KoN_FTS5bD6md8vyurSSBRaBuwCP8GX1UkX6_Hu-gSQ6RSnHFu9n2DbeV9rDbKq6lk2Q7wBbPjXsjWaT7MHI7KQHDEN2nV-Ex1KjIBLlMk5QWHCdf0_b2KBoSeQWK1rrNAyPN7vWYO_umQLoRFealsHmwHFeBrD8uEIrwasXLI1kNE0tENaL-5nzEH2Eg",
  "offroad.jpg":
    "https://lh3.googleusercontent.com/aida-public/AB6AXuAG5vgKbyB5US9r9_v0UnCTRDKGHSVn1QnSf4f1KF8zbpJDu-aPXW836y_G44SUps0QHsXVHtm6ughCZWVDjaIp2pGJ_r-R8Gvw5e0ofrfss5ioqIfIl0ceOqQ3j2q44nVasrq-YrAwImFhcY50XuP3aT1B5nJx4Pnaxh8X4EAZycgtAWGEkFIfjD4KMhshfGDiF-0VSgG-XMf9buyMLERMLSMpGmZyDU6cF6wm1hsXtu8N2wP-f9EvjcF8Wh9OcsB7xQqn9ZjL0Oc",
  "mexico-map.jpg":
    "https://lh3.googleusercontent.com/aida-public/AB6AXuCAFQ53FVkDPUU8Mzpc-qC8ijLwZuXsATDf0rD-yREavHHBkvrzYGHH6Tpr4BiZBJ2_vidHvidX2y9DOd7XWHe2fMdiG7xsOTC1zUZKDiNJ8EkACxUqo6CmuKBdEFDt1PfFMXRs1oWmBignj2opDSbWcimCcS_0P2IRMQb4fSBesrYviDu_GPnHVjVVWi9HCmxyVgzzZs-9XQMuueVZ2HtY2HMEaqgcigjrtsDqdzJhyj1n-Zad2FFBt4pOXVB1pN8trruzMkXJXGg",
  "wagon.jpg":
    "https://lh3.googleusercontent.com/aida-public/AB6AXuDegCeNes9jZiJSQuHXk2rd6iJAyweQlSMYnJi25kve6AxhvNj9O4yYVn9NkoY6u2Pf2DayhbviHWUTrH0tT3D_bO1d6O4dnMOd83WuLssWEz7EX6oUTaWdmmB_JNN3_62FMdldR6XUXgEuxGA4nXwrYQ8SgENb9G3v61KiD4ZeF4k8USJwNgkTyooMAruWf1pAxd7JHjsady_g_ypiVG7DeKlW_QStWxJsFzpEBohJmQjo_ELZh9oLVOk_147clQDTC6Jp5EU_c7w",
  "quartermaster.jpg":
    "https://lh3.googleusercontent.com/aida-public/AB6AXuDCzSSq6T6mis7eiN6rsVZpDMenYUldNuzDL7_wkR4r6ZKsOWVAZO5lhWx3nTfNrmzHAzOmgriQhERK0lcooUk1s9gjeRrnQ6t1rBBwlEtVtzA8nCB0KACH_ewCWCrDlsE5ixEt0Nw_kUTHelL5q7Qm-UU9AJvq1Q1o4TcAmE1YqQR_J_Bvo75YC0z4C3biN9X9acdw6Rac-QiM9DnKV_7rU7dOry2ezMtvzVLKEC64m2Uo6weyCsl1fvASjE2di_gQMpf1TrhYfqo",
  "trialmaster.jpg":
    "https://lh3.googleusercontent.com/aida-public/AB6AXuD0kOFbwMu52YMdCj36EOT7rin4GiCpTxx61IWKST35Yp2X8ReeCO9rLNWVc9lZv6N5kxgogm-lRpjdX1TpUTpZIcrheE2sr6_zYTfu1ooUk3_5O-i_-RAfRd-YFWiPm8YU1F-iNAD_l4AnU1pVGxanng8QVw5fUnCP7u6Qmfht0SU2y_S0uZzYwBvITM4_eS9HVpZPqlOZTlEeEj5ZdQoI6yId4xKL_5_Q52BCvMlLRZizCF1n9FgDd5_DkBQXW65kVKbcnxGVuFY",
  "fieldmaster.jpg":
    "https://lh3.googleusercontent.com/aida-public/AB6AXuCzCDyW3Nqy0E3aTL0zB5eSzJXRA25Z3RsCosMZSs4oSHVsq8oyqNyscjWcW-a_0auarA4UYdNFvGKUHK6T7vcVlCO88e_m22gCN2Add5iKB0TV0saj1r2NMGg8vr_fny_rKO55qyM0byGuFXHGRFQn0AE3JtUjNZ_OB_arIYFfAdd5SqyZzUinUzZK93rE5-3_RHQcNycJB9wvDM1YCshVKSN0NylKAQ43nYmKg2RfIV4lDSvru-__vi6gTzyWNHcovVUJZ6WCArI",
  "avatar-carlos.jpg":
    "https://lh3.googleusercontent.com/aida-public/AB6AXuDaw931f4DeVyvzoGqZUoEaNOCu4BCIJTE8360pV6MW1BnoqO2wW8Bxcx7QkhTyWb9iTNJzr4xhZox-APYCwgBVR-t2OE76z96-d3URIWFpbEv9Q-T6L7_atxaSpHFwV9BfBd1-qLwPTuuKj5w97Dcu0eRgYlyEow-ns1bUPyisfMmiNLGh7oz-ekXAbIxokAyEmRXmRzYt7j35lqHG_jc6rhZu7tGD8fEbFLMADhLPPxCpjZS9iHw84D9FFbJHOeCr0eTu_4IC73o",
  "avatar-alejandro.jpg":
    "https://lh3.googleusercontent.com/aida-public/AB6AXuDp2RgXsOMlTblLK-fTc5AvLt6M-ERc_JLO37ptWL8Tc5hgYSGlgjHratPjEMel0JfN35_smHaMZ3Auu92Yq-ja8_vd9HUR17CxsTbfq-46l_p9uoTeaErQyWJqJVCaY-pqaNdQvijhGUgRga1bnkDl7Jn2IQ8eyikOXvLhRvF0Sc3O2gqgTrKZt6WDtlZjquVFMklYKJ_YpGFktMnFP_cHLv7v0aXGp3aQYg-1S3hMAhq0YWyoR4SEgVI2xEdnZsY1lhfEqlUvRg0",
  "avatar-mauricio.jpg":
    "https://lh3.googleusercontent.com/aida-public/AB6AXuBAKxbg65bxjw9Lnpeb5tcn8m5wa0ZdsPBBxAjv6gI9QkAt2QFtMLer6EXVz6glVJgcFiXD4h3G_-cn7BFfM0MtNErNRwOHWDClmHyAGMBN59vlFHDgJtgXETDv2fYkiyRnM94skpIs1QrTZ84yzQoHmBNIf2bJWaYNhxjVp_2IxVBPVPdRAl8lRDRvwIsRvnDJvcwgaLwJAOwvEXXxNspgp3MyE_vZ8W1bVxRzY3q1QHwOz4Up5xLF2PIbLhfL9lRMqIqsrHwTxAo",
  "location-polanco.jpg":
    "https://lh3.googleusercontent.com/aida-public/AB6AXuAS0yMp2bLaSo87Ns8iRxQR41sERF4xRS2imosW8O7-_GA5gw0yEAZpOU2WdihSgvNOltR1j96Jho_Ne-yja78w7oiSstvE6C5p1wrip9ePIAMehsC1pEEl2YbBt8S6oYufEgAe8vs5OGWVRWhcJTtTGdOKNa2B2DBr4MYnvSSa9FrhTTjYLIl91nQBXewcKdLls6RjO7uYMZ0e8q-rrF25ce0NnVDz0Audb5xK-j71vboTfNQPSKTwV7mwaVhU1vLYYf5uNVlZW6A",
  "location-monterrey.jpg":
    "https://lh3.googleusercontent.com/aida-public/AB6AXuD7TFRxh57qJI2eYi3J01mEFEhdUByWoOhN4lbCmqYkxZ9Iu9ZZEAilVxlTUSNUWSq3D9CNYDJWBMbzvzw4CU-mcE9dhAtp7m9QB3B2NywBOTqon8RXZdCq72zQhPYRJD1oUhRhqsjzmkwAzKS_He0hW_LlBfclhTgi10Dfgdtk6_gJKB2sMLDZKaP_Fm8jkhfKPAHKxdmb8UwtXwqOOCz-HXZySYfDp-V4VzuLsmIhLozd2lzEpQpzGgLqtI7ncRmyI2JKueW-eyw",
  "location-guadalajara.jpg":
    "https://lh3.googleusercontent.com/aida-public/AB6AXuDg4PNfDlgdQ4XkzjsOK7FgbCJ9sB5bQylsxVCUyoF2Otjqdyv8o64THwPfYeeCnukDJiWrQNh0gs1mib571mksMBx9JCu3Ad3iMfpYcYd7oT0XMt2kxenHnCc58q9ddsO7keBhOvy3FePQkwged9QDyLCr36ERYmYxArhcgwYfLSQ5aYay8kq6iqNl2OsYXioTVMIGBBk9tYTw8EA98mZcHLGrd49VGeztm7IBPlJK-57GhDkC89JXKbiCp-hAjboWa8VhbKo32ic",
  "location-cancun.jpg":
    "https://lh3.googleusercontent.com/aida-public/AB6AXuA8ZHgcngHaGGzgK0tjLNLy_m6f6totd99C1w3Yye3Affz8BFgAd7RaIM-9HoltGhdvWnlsuqlEUyNlsE6rUPEEbb_1Sib6TcfOBfw6qNA_spyAouosajLoMj8FLxOqwZ8VRjNR4WuK4rcdBGTOA3UNUW1fnzMhSh4bRZcZLNybtMKjjr0eQWWd9gWoZiIIfOjiraG5y5MdMh-7E44IDrXCLsYjs1PaxEZ6v0WcUbAxLLHPXZBir9Frahy6YnmrC6SuRW80m_i-OmU",
};

await mkdir(outputDir, { recursive: true });

for (const [filename, url] of Object.entries(assets)) {
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`Failed to download ${filename}: ${response.status}`);
  }
  const buffer = Buffer.from(await response.arrayBuffer());
  await writeFile(path.join(outputDir, filename), buffer);
  console.log(`Saved ${filename}`);
}
