const path = require("path");
const webpack = require("webpack");
const HtmlWebpackPlugin = require('html-webpack-plugin');
const { CleanWebpackPlugin } = require("clean-webpack-plugin");

module.exports = env = (env, argv) => {
    const plugins = [
        new CleanWebpackPlugin(),
    ];

    const base = {
        entry: ['@babel/polyfill', './src/index.js'],

        output: {
            path: path.resolve(__dirname, "./dist"),
            filename: "[name].bundle.js",
        },

        module: {
            rules: [
                {
                    test: /\.(?:js|mjs|cjs|jsx)$/,
                    exclude: /node_modules/,
                    loader: 'babel-loader'
                },
                {
                    test: /\.tsx?$/,
                    use: "ts-loader",
                    exclude: /node_modules/,
                },
                {
                    test: /\.(png|jpg|jpeg|gif)$/i,
                    use: [{
                        loader: "url-loader",
                        options: {
                            limit: true,
                        }
                    }]
                },
                {
                    test: /\.svg$/,
                    loader: "svg-inline-loader",
                    type: 'asset/inline'
                },
                {
                    test: /\.(woff(2)?|ttf|eot|otf|woff2)$/,
                },
                {
                    test: /\.txt/,
                },
                {
                    test: /\.(css)$/,
                    use: ["style-loader", "css-loader"],
                },
                {
                    test: /\.scss$/,
                    use: [
                        { loader: "style-loader" },
                        { loader: "css-loader", options: { modules: { namedExport: false } } },
                        { loader: "sass-loader" },
                    ]
                }
            ]
        },
        resolve: {
            extensions: ['.css', '.js', '.jsx', '.ts', '.tsx'],
            fallback: {
                'react/jsx-runtime': 'react/jsx-runtime.js',
                'react/jsx-dev-runtime': 'react/jsx-dev-runtime.js',
            }
        },
    };

    const dev = {
        devServer: {
            historyApiFallback: true,
            hot: true,
            compress: true,
            port: 3002,
            static: {
                directory: path.join(__dirname, './src/public'),
            },
        },
        mode: "development",
        plugins: plugins.concat([
            // new HtmlWebpackPlugin({
            //     template: path.resolve(__dirname, './src/template.html'),
            //     inject: true,
            // }),
            new webpack.HotModuleReplacementPlugin(),
            new webpack.ProvidePlugin({
                jQuery: "jquery",
                AJS: "@atlassian/aui",
            })
        ])
    }

    const prod = {
        mode: "production",
        plugins: plugins,
    }

    return argv.mode === 'development' ? { ...base, ...dev } : { ...base, ...prod }
}