//const common = require('./webpack-common.config.js')
const path = require('path')
const webpack = require('webpack')
//const ExtractTextPlugin = require('extract-text-webpack-plugin')

console.log(__dirname);
module.exports = {
    mode: "development",
    entry: './public_html/react/src/index.jsx',
    output: {
        //path: __dirname + '/public',
        path: '/public_html/react/dist',
        filename: './bundle.js',
        publicPath: '/'
    },
    devServer: {
        port: 8080,
        contentBase: './public_html/react/public',
        historyApiFallback: true
    },
    resolve: {
        extensions: ['.js', '.jsx']
    },
    module:{
        rules: [{
            test: /.jsx?$/,
            loader: 'babel-loader',
            exclude: '/node_modules/',
            query: {
                presets: ['@babel/react', '@babel/env']
                //plugins: ['transform-object-rest-spread']
            }
        },
        {
                test: /\.scss$/,
                loaders: ['style-loader', 'css-loader', 'sass-loader']
                //include: '/public_html/react/src/sass'
        },
        {
            test: /\.(png|jp(e*)g|svg)$/,  
            use: [{
                loader: 'url-loader',
                options: { 
                    limit: 8000, // Convert images < 8kb to base64 strings
                    name: 'images/[hash]-[name].[ext]'
                } 
            }]
        }]
    }
}